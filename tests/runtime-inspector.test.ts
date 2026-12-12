import { describe, expect, it } from "vitest";
import {
  createRuntimeNameLookup,
  describeRuntimeOptionValue,
  findRuntimeBoundProperty,
  listRuntimeInteractions,
  listRuntimeQueries,
  readRuntimeRecords,
} from "../src/core/runtime-inspector.js";

const ORDER = "a".repeat(32);
const CUSTOMER = "b".repeat(32);
const STATUS = "c".repeat(32);
const ORDER_CUSTOMER = "d".repeat(32);
const CUSTOMER_NAME = "e".repeat(32);
const UNKNOWN = "f".repeat(32);

const lookup = createRuntimeNameLookup({
  models: [
    { id: ORDER, name: "Order" },
    { id: CUSTOMER, name: "Customer" },
  ],
  // The artifact can also hold a collection keyed by id.
  properties: {
    [STATUS]: { id: STATUS, name: "status", modelId: ORDER },
    [ORDER_CUSTOMER]: { id: ORDER_CUSTOMER, name: "customer", modelId: ORDER },
    [CUSTOMER_NAME]: { id: CUSTOMER_NAME, name: "name", modelId: CUSTOMER },
  },
});

describe("runtime inspector options", () => {
  it("names models and properties", () => {
    expect(lookup(ORDER)).toBe("Order");
    expect(lookup(STATUS)).toBe("Order.status");
    expect(lookup(UNKNOWN)).toBeNull();
    expect(createRuntimeNameLookup(null)(ORDER)).toBeNull();
  });

  it("shows a property path with its model once", () => {
    expect(
      describeRuntimeOptionValue(
        { id: [ORDER_CUSTOMER, CUSTOMER_NAME], type: "PROPERTY" },
        lookup,
      ),
    ).toBe("Order.customer.name");
  });

  it("falls back to the stored name for an unknown path", () => {
    expect(
      describeRuntimeOptionValue({ id: [UNKNOWN], name: "legacy" }, lookup),
    ).toBe("legacy");
    expect(describeRuntimeOptionValue({ id: [UNKNOWN] }, lookup)).toBe(UNKNOWN);
  });

  it("shows plain values, lists and text with variables", () => {
    expect(describeRuntimeOptionValue(true, lookup)).toBe("true");
    expect(describeRuntimeOptionValue(null, lookup)).toBe("");
    expect(describeRuntimeOptionValue(ORDER, lookup)).toBe("Order");
    expect(describeRuntimeOptionValue(["0rem", "M"], lookup)).toBe("0rem, M");
    expect(
      describeRuntimeOptionValue(["Status: ", { id: [STATUS] }], lookup),
    ).toBe("Status: {{Order.status}}");
  });

  it("names the ids inside a filter", () => {
    expect(
      describeRuntimeOptionValue(
        { _and: [{ [STATUS]: { eq: "Open" } }] },
        lookup,
      ),
    ).toBe('{"_and":[{"Order.status":{"eq":"Open"}}]}');
  });

  it("finds the property a component shows", () => {
    expect(
      findRuntimeBoundProperty(
        { sortable: true, property: { id: [STATUS] } },
        lookup,
      ),
    ).toBe("Order.status");
    expect(
      findRuntimeBoundProperty({ orderProperty: { id: [STATUS] } }, lookup),
    ).toBe("Order.status");
    expect(findRuntimeBoundProperty({ sortable: true }, lookup)).toBeNull();
  });
});

describe("runtime inspector data", () => {
  const cache = {
    ROOT_QUERY: {
      __typename: "Query",
      'allOrder({"skip":0,"take":2,"where":{}})': {
        __typename: "OrderList",
        results: [{ __ref: "Order:1" }, { __ref: "Order:2" }],
        totalCount: 7,
      },
      'oneCustomer({"where":{}})': { __ref: "Customer:9" },
      me: null,
    },
    "Order:1": {
      __typename: "Order",
      id: 1,
      customer: { __ref: "Customer:9" },
    },
    "Order:2": { __typename: "Order", id: 2, tags: [{ __ref: "Tag:3" }] },
    "Customer:9": { __typename: "Customer", id: 9, name: "Harbor Supply" },
  };

  it("lists queries with their arguments and records", () => {
    expect(listRuntimeQueries(cache)).toEqual([
      {
        key: 'allOrder({"skip":0,"take":2,"where":{}})',
        name: "allOrder",
        args: { skip: 0, take: 2, where: {} },
        refs: ["Order:1", "Order:2"],
        totalCount: 7,
      },
      {
        key: 'oneCustomer({"where":{}})',
        name: "oneCustomer",
        args: { where: {} },
        refs: ["Customer:9"],
        totalCount: null,
      },
      { key: "me", name: "me", args: null, refs: [], totalCount: null },
    ]);
    expect(listRuntimeQueries(null)).toEqual([]);
  });

  it("reads records without type names and with references as keys", () => {
    expect(
      readRuntimeRecords(cache, ["Order:1", "Order:2", "Order:404"]),
    ).toEqual([
      { id: 1, customer: "Customer:9" },
      { id: 2, tags: ["Tag:3"] },
    ]);
    expect(readRuntimeRecords(cache, ["Order:1", "Order:2"], 1)).toHaveLength(
      1,
    );
  });

  it("lists interactions with their targets from the page script", () => {
    const show =
      "e=>{var t,r,n,o;null==(r=F.current)||null==(t=r.Show)||t.call(r,e),null==(o=$.current)||null==(n=o.Hide)||n.call(o,e)}";
    const filter =
      'e=>{var t,r;null==(r=F.current)||null==(t=r["Advanced filter"])||t.call(r,e)}';
    // Two pages reuse the ref names F and $ for different components.
    const page = (id: string) =>
      `function(){let F=(0,n.useRef)(null),$=(0,n.useRef)(null);return c(a,{uuid:"button${id}",options:{},Click:${show}}),c(b,{uuid:"dialog${id}",ref:F,options:{}}),c(b,{uuid:"box${id}",ref:$,options:{}})}`;
    const script = page("1") + page("2");

    expect(listRuntimeInteractions({ Click: show }, "button2", script)).toEqual(
      [
        {
          event: "Click",
          calls: [
            { name: "Show", target: "dialog2" },
            { name: "Hide", target: "box2" },
          ],
        },
      ],
    );
    expect(
      listRuntimeInteractions({ Change: filter }, "button1", null),
    ).toEqual([
      { event: "Change", calls: [{ name: "Advanced filter", target: null }] },
    ]);
    expect(
      listRuntimeInteractions({ Click: "e=>{custom(e)}" }, "missing", script),
    ).toEqual([{ event: "Click", calls: [] }]);
  });
});
