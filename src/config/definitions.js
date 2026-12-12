  /**
   * Builds a 24px stroke icon. Stroke icons set their own fill and stroke,
   * so the rules that fill the older solid icons skip them.
   *
   * @param {string} path
   * @param {number} [strokeWidth]
   * @returns {string}
   */
  function createStrokeIcon(path, strokeWidth = 1.8) {
    return `<svg class="power-browser-stroke-icon-v2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  }

  const SvgIcons = Object.freeze({
    organization:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.43 10.58v-1.5H11.9v1.5h1.53zm0 2.93v-1.45H11.9v1.45h1.53zM8.77 4.66V3.21H7.23v1.45h1.54zm0 2.98V6.15H7.23v1.49h1.54zm0 2.94v-1.5H7.23v1.5h1.54zm0 2.93v-1.45H7.23v1.45h1.54zM4.1 7.64V6.15H2.57v1.49H4.1zm0 2.94v-1.5H2.57v1.5H4.1zm0 2.93v-1.45H2.57v1.45H4.1zm6.23-5.87H15V15H1V4.66h4.67V3.21L8 1l2.33 2.21v4.43z"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.1 1 12h3v9h7v-6h2v6h7v-9h3L12 2.1zm0 2.69 6 5.4V19h-3v-6H9v6H6v-8.81l6-5.4z"/></svg>',
    runtime:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v18H3V3zm2 4v12h14V7H5zm2-2h2v1H7V5zm4 0h2v1h-2V5zm4 0h2v1h-2V5z"/></svg>',
    page: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2.5 2.5c0-.83.65-1.5 1.46-1.5h6.25v6c0 .83.65 1.5 1.46 1.5h5.83v9c0 .83-.65 1.5-1.46 1.5H3.96c-.8 0-1.46-.67-1.46-1.5v-15zm15 4.5h-5.83V1l5.83 6z"/></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.7 16.6-1.4 1.4-6-6 6-6 1.4 1.4L4.1 12l4.6 4.6zm6.6 0 4.6-4.6-4.6-4.6L16.7 6l6 6-6 6-1.4-1.4zM13.9 3 9.8 21h-2L11.9 3h2z"/></svg>',
    backoffice:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M18 11H2a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1zM5 17a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM18 1H2a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM5 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>',
    model:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 8.71c4.14 0 7.5-.89 7.5-2v2c0 1.1-3.36 2-7.5 2s-7.5-.9-7.5-2v-2c0 1.11 3.36 2 7.5 2zm0 3.86c4.14 0 7.5-.89 7.5-2v2c0 1.1-3.36 2-7.5 2s-7.5-.9-7.5-2v-2c0 1.11 3.36 2 7.5 2zm0 3.86c4.14 0 7.5-.89 7.5-2v2c0 1.1-3.36 2-7.5 2s-7.5-.9-7.5-2v-2c0 1.11 3.36 2 7.5 2zM10 1c4.14 0 7.5.89 7.5 2v2c0 1.1-3.36 2-7.5 2S2.5 6.1 2.5 5V3c0-1.11 3.36-2 7.5-2z"/></svg>',
    monitor:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h20v14H14v2h4v2H6v-2h4v-2H2V3zm2 2v10h16V5H4zm3 7V9h2v3H7zm4 0V7h2v5h-2zm4 0V8h2v4h-2z"/></svg>',
    playground:
      '<svg type="playground" viewBox="0 0 29.999 30" aria-hidden="true"><path d="M4.08 22.864l-1.1-.636L15.248.98l1.1.636z"/><path d="M2.727 20.53h24.538v1.272H2.727z"/><path d="M15.486 28.332L3.213 21.246l.636-1.1 12.273 7.086zm10.662-18.47L13.874 2.777l.636-1.1 12.273 7.086z"/><path d="M3.852 9.858l-.636-1.1L15.5 1.67l.636 1.1z"/><path d="M25.922 22.864l-12.27-21.25 1.1-.636 12.27 21.25zM3.7 7.914h1.272v14.172H3.7zm21.328 0H26.3v14.172h-1.272z"/><path d="M15.27 27.793l-.555-.962 10.675-6.163.555.962z"/><path d="M27.985 22.5a2.68 2.68 0 0 1-3.654.981 2.68 2.68 0 0 1-.981-3.654 2.68 2.68 0 0 1 3.654-.981c1.287.743 1.724 2.375.98 3.654M6.642 10.174a2.68 2.68 0 0 1-3.654.981A2.68 2.68 0 0 1 2.007 7.5a2.68 2.68 0 0 1 3.654-.981 2.68 2.68 0 0 1 .981 3.654M2.015 22.5a2.68 2.68 0 0 1 .981-3.654 2.68 2.68 0 0 1 3.654.981 2.68 2.68 0 0 1-.981 3.654c-1.287.735-2.92.3-3.654-.98m21.343-12.326a2.68 2.68 0 0 1 .981-3.654 2.68 2.68 0 0 1 3.654.981 2.68 2.68 0 0 1-.981 3.654 2.68 2.68 0 0 1-3.654-.981M15 30a2.674 2.674 0 1 1 2.674-2.673A2.68 2.68 0 0 1 15 30m0-24.652a2.67 2.67 0 0 1-2.674-2.674 2.67 2.67 0 1 1 5.347 0A2.67 2.67 0 0 1 15 5.347"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 1H4a2 2 0 0 0-2 2v12h2V3h12V1zm4 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h12v14z"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 2a8 8 0 1 0 4.9 14.32L20.59 22 22 20.59l-5.68-5.69A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"/></svg>',
    settings:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 10.63A2.63 2.63 0 1 0 8 5.37a2.63 2.63 0 0 0 0 5.26zm5.35-1.94 1.51 1.15-1.38 2.89-1.78-.69c-.47.33-1.01.64-1.65.82L9.78 15H6.22l-.27-2.14a5.9 5.9 0 0 1-1.65-.82l-1.78.69-1.38-2.89 1.51-1.15A5.2 5.2 0 0 1 2.62 8c0-.31.01-.54.03-.69L1.14 6.16l1.38-2.89 1.78.69c.47-.33 1.01-.64 1.65-.82L6.22 1h3.56l.27 2.14c.64.18 1.18.49 1.65.82l1.78-.69 1.38 2.89-1.51 1.15c.02.15.03.38.03.69s-.01.54-.03.69z"/></svg>',
    switch:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 4-4v3h9v2h-9v3L7 7zm10 10-4 4v-3H4v-2h9v-3l4 4z"/></svg>',
    dragVertical:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 18C14 18.5523 14.4477 19 15 19C15.5523 19 16 18.5523 16 18C16 17.4477 15.5523 17 15 17C14.4477 17 14 17.4477 14 18Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 18C8 18.5523 8.44772 19 9 19C9.55228 19 10 18.5523 10 18C10 17.4477 9.55228 17 9 17C8.44772 17 8 17.4477 8 18Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 12C14 12.5523 14.4477 13 15 13C15.5523 13 16 12.5523 16 12C16 11.4477 15.5523 11 15 11C14.4477 11 14 11.4477 14 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 12C8 12.5523 8.44772 13 9 13C9.55228 13 10 12.5523 10 12C10 11.4477 9.55228 11 9 11C8.44772 11 8 11.4477 8 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 6C14 6.55228 14.4477 7 15 7C15.5523 7 16 6.55228 16 6C16 5.44772 15.5523 5 15 5C14.4477 5 14 5.44772 14 6Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 6C8 6.55228 8.44772 7 9 7C9.55228 7 10 6.55228 10 6C10 5.44772 9.55228 5 9 5C8.44772 5 8 5.44772 8 6Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    action:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.69976 0.33991C5.82627 0.12906 6.05412 0.00005 6.3 0.00005L11.9 0.00005C12.16215 0.00005 12.40243 0.1466 12.52239 0.37975C12.64235 0.6129 12.62196 0.89355 12.46962 1.10692L9.41019 4.90005H11.2C11.48306 4.90005 11.73839 5.0706 11.84671 5.33217C11.95504 5.59374 11.89519 5.89482 11.69499 6.09502L3.99499 13.79499C3.75223 14.0378 3.36923 14.06869 3.09072 13.86787C2.81221 13.66715 2.72038 13.29405 2.87392 12.98701L5.16738 8.40004H2.10002C1.84783 8.40004 1.61514 8.26439 1.49088 8.04493C1.36663 7.82548 1.37002 7.55615 1.49978 7.3399L5.69976 0.33991Z"/></svg>',
    nextgenPage:
      '<svg viewBox="0 0 14 14" aria-hidden="true" fill="none"><g transform="translate(-0.05 -0.05) scale(0.94)"><path id="path6" d="m 8.8671875,2.2148438 a 0.5,0.5 0 0 0 -0.5,0.5 v 2.3242187 c 0,0.4967234 0.4134448,0.9101562 0.9101563,0.9101562 h 2.3242192 a 0.5,0.5 0 0 0 0.5,-0.5 0.5,0.5 0 0 0 -0.5,-0.5 H 9.3671875 V 2.7148438 a 0.5,0.5 0 0 0 -0.5,-0.5 z m -6.4960937,0 c -0.8366244,0 -1.52539067,0.6887335 -1.52539067,1.5253906 V 13.3125 c 0,0.836624 0.69068667,1.525391 1.52734377,1.525391 h 8.2031251 c 0.836624,0 1.525391,-0.688767 1.525391,-1.525391 V 5.2773437 c 0,-0.2411254 -0.09496,-0.4738681 -0.265625,-0.6445312 L 9.6835938,2.4804688 C 9.5131221,2.3099971 9.2803659,2.2148438 9.0390625,2.2148438 Z m 0,1 H 9.0039063 L 11.101563,5.3125 v 8 c 0,0.296126 -0.229266,0.525391 -0.525391,0.525391 H 2.3730469 c -0.296218,0 -0.5273438,-0.229265 -0.5273438,-0.525391 V 3.7402344 c 0,-0.296218 0.229265,-0.5253906 0.5253907,-0.5253906 z M 4.0820312,0.16210937 a 0.5,0.5 0 0 0 -0.4999999,0.5 0.5,0.5 0 0 0 0.4999999,0.50000003 h 6.2871098 l 2.785156,2.7851562 v 8.3378904 a 0.5,0.5 0 0 0 0.5,0.5 0.5,0.5 0 0 0 0.5,-0.5 V 3.7402344 A 0.50005,0.50005 0 0 0 14.007813,3.3867188 L 10.929688,0.30859375 A 0.50005,0.50005 0 0 0 10.576172,0.16210937 Z m 0,5.47070313 a 0.5,0.5 0 0 0 -0.4999999,0.5 0.5,0.5 0 0 0 0.4999999,0.5 h 2.0507813 a 0.5,0.5 0 0 0 0.5,-0.5 0.5,0.5 0 0 0 -0.5,-0.5 z m 0,2.734375 a 0.5,0.5 0 0 0 -0.4999999,0.5 0.5,0.5 0 0 0 0.4999999,0.5 H 4.765625 a 0.5,0.5 0 0 0 0.5,-0.5 0.5,0.5 0 0 0 -0.5,-0.5 z m 0,2.7343755 a 0.5,0.5 0 0 0 -0.4999999,0.5 0.5,0.5 0 0 0 0.4999999,0.5 h 4.7851563 a 0.5,0.5 0 0 0 0.5,-0.5 0.5,0.5 0 0 0 -0.5,-0.5 z" baseline-shift="baseline" display="inline" overflow="visible" vector-effect="none" fill="currentColor" stroke-linecap="round" stroke-linejoin="round" enable-background="accumulate" stop-color="currentColor" stop-opacity="1" opacity="1"></path></g></svg>',
    nextgenModel:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.70004 3.50005V2.10005C0.70004 0.94026 3.52063 0.00005 7.00001 0.00005C10.47935 0.00005 13.3 0.94026 13.3 2.10005V3.50005C13.3 4.65985 10.47935 5.60005 7.00001 5.60005C3.52063 5.60005 0.70004 4.65985 0.70004 3.50005ZM7.00001 6.82511C10.47935 6.82511 13.3 5.88492 13.3 4.72511V7.70011C13.3 8.8599 10.47935 9.80009 7.00001 9.80009C3.52063 9.80009 0.70004 8.8599 0.70004 7.70011V4.72511C0.70004 5.88492 3.52063 6.82511 7.00001 6.82511ZM13.3 8.92509C13.3 10.0849 10.47935 11.02509 7.00001 11.02509C3.52063 11.02509 0.70004 10.0849 0.70004 8.92509V11.90009C0.70004 13.0599 3.52063 14.00009 7.00001 14.00009C10.47935 14.00009 13.3 13.0599 13.3 11.90009V8.92509Z"/></svg>',
    logs:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7.13916 7.43658C7.04213 7.32341 6.92322 7.23732 6.78243 7.17638C6.64259 7.11737 6.48277 7.08739 6.30297 7.08739C6.12223 7.08739 5.96051 7.11737 5.81876 7.17638C5.67702 7.23732 5.55811 7.32341 5.46108 7.43658C5.36404 7.54975 5.28984 7.68711 5.23752 7.84962C5.1852 8.01309 5.15952 8.19494 5.15952 8.39905C5.15952 8.60411 5.1852 8.78693 5.23752 8.95037C5.28984 9.11295 5.36404 9.25024 5.46108 9.36346C5.55811 9.4766 5.67702 9.5627 5.81876 9.62167C5.96051 9.68074 6.12223 9.71066 6.30297 9.71066C6.48277 9.71066 6.64259 9.68074 6.78243 9.62167C6.92322 9.5627 7.04213 9.4766 7.13916 9.36346C7.23715 9.25024 7.31135 9.11295 7.36177 8.95037C7.41409 8.78693 7.44073 8.60411 7.44073 8.39905C7.44073 8.19494 7.41409 8.01309 7.36177 7.84962C7.31135 7.68711 7.23715 7.54975 7.13916 7.43658Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M1.40004 1.4001C1.40004 0.62691 2.02548 0.00011 2.79868 0.00011H8.40002C8.58567 0.00011 8.76374 0.07386 8.89499 0.20513L12.39499 3.70514C12.52624 3.83641 12.6 4.01446 12.6 4.2001V4.9001C13.37315 4.9001 14 5.52691 14 6.30011V10.50009C14 11.27332 13.37315 11.90009 12.6 11.90009V12.60289C12.6 13.37604 11.97324 14.00009 11.2 14.00009H2.80004C2.02684 14.00009 1.40004 13.37332 1.40004 12.60009L1.40004 11.90009C0.62685 11.90009 0.00005 11.27332 0.00005 10.50009V6.30011C0.00005 5.52691 0.62685 4.9001 1.40004 4.9001V1.4001ZM11.2 4.2001V4.9001H2.80004V2.1001C2.80004 1.7135 3.11344 1.4001 3.50004 1.4001H8.40002V3.50011C8.40002 3.88671 8.71342 4.2001 9.1 4.2001L11.2 4.2001ZM3.50004 12.60009C3.11344 12.60009 2.80004 12.28666 2.80004 11.90009H11.2C11.2 12.28666 10.88658 12.60009 10.5 12.60009H3.50004ZM1.40004 10.50009V6.30011H2.33957V9.67636H3.85003V10.50009H1.40004ZM8.40002 8.39914C8.40002 8.6961 8.35055 8.97181 8.25066 9.2281C8.14888 9.48351 8.00618 9.70594 7.82353 9.89459C7.63993 10.0842 7.42018 10.23216 7.16143 10.33953C6.90457 10.44689 6.61728 10.50009 6.30335 10.50009C5.98847 10.50009 5.70213 10.44689 5.44243 10.33953C5.18368 10.23216 4.96297 10.0842 4.77842 9.89459C4.59483 9.70594 4.45118 9.48351 4.35129 9.2281C4.25045 8.97181 4.20003 8.6961 4.20003 8.39914C4.20003 8.10121 4.25045 7.82554 4.35129 7.5692C4.45118 7.31384 4.59483 7.09136 4.77842 6.9037C4.96297 6.71605 5.18368 6.56805 5.44243 6.46068C5.70213 6.3533 5.98847 6.30011 6.30335 6.30011C6.61728 6.30011 6.90457 6.35428 7.16143 6.46261C7.42018 6.56998 7.63993 6.71895 7.82353 6.90563C8.00618 7.09426 8.14888 7.31673 8.25066 7.5721C8.35055 7.82843 8.40002 8.10315 8.40002 8.39914ZM12.31125 7.27321C12.28509 7.31286 12.25192 7.34382 12.21369 7.36606C12.17545 7.38928 12.13424 7.39992 12.08891 7.39992C12.0316 7.39992 11.96921 7.38154 11.90682 7.34382C11.82842 7.29836 11.75597 7.25967 11.68554 7.22677C11.61711 7.19292 11.54571 7.1668 11.47326 7.14649C11.40081 7.12521 11.32434 7.1107 11.24392 7.10103C11.16343 7.09135 11.07391 7.08748 10.97425 7.08748C10.78814 7.08748 10.62119 7.11844 10.47226 7.18131C10.32238 7.24516 10.19664 7.33318 10.09199 7.44829C9.98742 7.56242 9.90587 7.69978 9.85057 7.86132C9.79423 8.0219 9.76605 8.20084 9.76605 8.39914C9.76605 8.61678 9.79624 8.8102 9.85862 8.97951C9.92197 9.14979 10.00851 9.29198 10.11815 9.40896C10.22989 9.52507 10.36061 9.61406 10.51251 9.67601C10.6624 9.73595 10.82944 9.76693 11.00846 9.76693C11.14627 9.76693 11.26807 9.75529 11.37369 9.73306C11.4793 9.71075 11.62499 9.67986 11.71949 9.64311V9.01915H11.24891C11.18758 9.01915 11.13928 9.00366 11.1041 8.97085C11.06884 8.93891 11.05072 8.89927 11.05072 8.84993V8.39914H12.6V10.05996C12.48931 10.1374 12.34651 10.20407 12.22874 10.25833C12.11009 10.31537 11.98435 10.36079 11.84951 10.39561C11.71573 10.4314 11.57389 10.45756 11.42094 10.47594C11.27105 10.49239 11.10708 10.50009 10.93304 10.50009C10.62014 10.50009 10.33042 10.44689 10.06583 10.34145C9.7993 10.23505 9.56786 10.08805 9.3737 9.90036C9.17954 9.71373 9.02562 9.49217 8.91502 9.23493C8.80635 8.97855 8.75 8.69997 8.75 8.39914C8.75 8.09251 8.80329 7.81102 8.90794 7.55373C9.0146 7.29739 9.16545 7.07588 9.36163 6.89016C9.55981 6.70347 9.79624 6.55934 10.07493 6.45487C10.35361 6.35137 10.66441 6.30011 11.00846 6.30011C11.18758 6.30011 11.35452 6.31365 11.5115 6.34267C11.66742 6.37072 11.81128 6.40941 11.9441 6.45777C12.07587 6.5071 12.19759 6.56514 12.30626 6.63189C12.4159 6.70057 12.51346 6.77311 12.6 6.85243L12.31125 7.27321Z"/></svg>',
    configurations:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M13.8852 3.3386C13.80557 3.00741 13.38505 2.89674 13.14416 3.13758L11.04644 5.23483L8.76916 5.23482V2.95843L10.86689 0.86118C11.10786 0.62042 10.99709 0.19991 10.6659 0.12047C10.01674 -0.03548 9.31376 -0.04694 8.5854 0.12727C6.90145 0.52995 5.58744 1.95989 5.31889 3.66924C5.17628 4.37955 5.24479 5.08903 5.45854 5.73004L0.57794 10.60885C-0.19265 11.37911 -0.19265 12.62748 0.57794 13.39748C0.93858 13.7837 1.4428 14.00009 1.92346 14.00009C2.40412 14.00009 2.93302 13.8075 3.31859 13.42241L8.19918 8.54362C8.84205 8.75551 9.55045 8.82411 10.2865 8.70809C11.99677 8.43854 13.42696 7.12475 13.82981 5.4428C14.05232 4.68909 14.04139 3.98782 13.8852 3.3386Z"/></svg>',
    roles:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.83775 10.75996C10.84912 10.78411 10.85962 10.80853 10.86916 10.83329C11.02176 11.2287 10.93916 11.69604 10.62145 12.01366C10.19226 12.44294 9.48981 12.44294 9.06071 12.01366C8.63143 11.58447 8.63144 10.88203 9.06071 10.45292C9.37825 10.13521 9.8455 10.05261 10.24091 10.20513C10.26576 10.21466 10.29026 10.22516 10.3145 10.23663C10.42571 10.28913 10.52984 10.36123 10.62145 10.45292C10.71315 10.54454 10.78525 10.64866 10.83775 10.75996ZM10.23645 9.06343C9.54844 8.9376 8.81212 9.14069 8.28017 9.67251C7.4192 10.5336 7.41939 11.93316 8.28035 12.79416C9.14139 13.65516 10.54095 13.65499 11.40204 12.79399C11.74119 12.45484 11.94655 12.03256 12.0183 11.5927C12.05461 11.36966 12.05663 11.14208 12.02425 10.9186C11.60801 10.14956 10.9879 9.50705 10.23645 9.06343ZM7.52601 14H0.80005C0.35822 14 0.00005 13.64178 0.00005 13.19999C0.00005 10.549 2.14908 8.39998 4.80003 8.39998H7.60777C7.49787 8.48682 7.39183 8.58099 7.29032 8.68249C5.88248 10.09032 5.88248 12.37626 7.29032 13.78405C7.36642 13.86017 7.44506 13.9321 7.52601 14Z"/><rect x="3.5" width="7" height="7" rx="3.5"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12.96278 7.07107L10.79059 9.24324C9.97115 8.85045 8.95921 8.99351 8.28026 9.67251C7.41918 10.5336 7.41918 11.93308 8.28026 12.79416C9.1413 13.65525 10.54086 13.65525 11.40186 12.79416C12.08086 12.11516 12.22401 11.10331 11.83114 10.28379L11.92223 10.1927H12.96278V9.15215H14.00332L13.99291 7.06067L12.96278 7.07107ZM10.62145 12.01375C10.19226 12.44294 9.4899 12.44294 9.06071 12.01375C8.63143 11.58456 8.63143 10.88211 9.06071 10.45292C9.4899 10.02365 10.19226 10.02365 10.62145 10.45292C11.05072 10.88211 11.05072 11.58456 10.62145 12.01375Z"/></svg>',
    translate:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M4.90002 1.39999C4.90002 1.01339 4.58661 0.69999 4.20002 0.69999C3.81342 0.69999 3.50002 1.01339 3.50002 1.39999V2.09999H0.70001C0.31341 2.09999 0.00001 2.41339 0.00001 2.79999C0.00001 3.18659 0.31341 3.49999 0.70001 3.49999H6.07336C5.94006 3.83708 5.75548 4.23253 5.52791 4.65294C5.15109 5.34909 4.66989 6.08878 4.13271 6.72956C4.11625 6.71353 4.09949 6.69702 4.08249 6.68001C3.77226 6.36979 3.38491 5.90453 3.07611 5.28694C2.90322 4.94115 2.48275 4.801 2.13696 4.97389C1.79118 5.14678 1.65102 5.56726 1.82391 5.91304C2.21511 6.69545 2.70277 7.28019 3.09254 7.66996C3.11847 7.6959 3.14401 7.721 3.16908 7.74528C2.46015 8.43978 1.87771 8.90286 1.17865 9.13588C0.81189 9.2582 0.61368 9.65457 0.73594 10.02137C0.85819 10.38809 1.25461 10.58636 1.62138 10.46404C2.64963 10.1213 3.45065 9.44003 4.23138 8.66511C4.2923 8.71525 4.35753 8.76768 4.4265 8.82131C4.84103 9.14366 5.44064 9.55141 6.07865 9.76404C6.44542 9.88636 6.84183 9.68809 6.96409 9.32137C7.08634 8.95458 6.88813 8.55817 6.52137 8.43591C6.10938 8.29858 5.659 8.00629 5.28602 7.7162C5.25428 7.6915 5.22346 7.66712 5.19364 7.64317C5.81116 6.90903 6.3471 6.08054 6.75911 5.3194C7.0193 4.83872 7.23544 4.37502 7.39414 3.96666C7.45561 3.8085 7.5113 3.65154 7.55799 3.49999H8.40002C8.78658 3.49999 9.1 3.18659 9.1 2.79999C9.1 2.41339 8.78658 2.09999 8.40002 2.09999H4.90002V1.39999Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M8.40002 5.59999C8.01342 5.59999 7.70002 5.91339 7.70002 6.29999V12.6C7.70002 12.98657 8.01342 13.3 8.40002 13.3H11.69998C12.9598 13.3 14 12.29183 14 11.025C14 10.18316 13.54071 9.4556 12.86285 9.06211C13.07644 8.7176 13.19999 8.31166 13.19999 7.87499C13.19999 6.60819 12.15987 5.59999 10.90005 5.59999H8.40002ZM11.79999 7.87499C11.79999 8.34788 11.40746 8.74999 10.90005 8.74999H9.1V6.99999H10.90005C11.40746 6.99999 11.79999 7.4021 11.79999 7.87499ZM11.69998 10.15H9.1V11.9H11.69998C12.20747 11.9 12.6 11.49785 12.6 11.025C12.6 10.55206 12.20747 10.15 11.69998 10.15Z"/></svg>',
    theme:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M12.63124 0.00011C12.99629 0.00011 13.31566 0.1212 13.58936 0.36339C13.86315 0.60558 14 0.90896 14 1.27355C14 1.60167 13.88266 1.99489 13.64807 2.45323C11.91698 5.72927 10.70466 7.68761 10.01114 8.32823C9.50539 8.80215 8.93708 9.03919 8.30617 9.03919C7.64918 9.03919 7.08475 8.7983 6.61287 8.31652C6.141 7.83474 5.90505 7.26313 5.90505 6.60167C5.90505 5.935 6.14491 5.38292 6.62461 4.94542L11.61449 0.42198C11.92214 0.14073 12.26111 0.00011 12.63124 0.00011ZM5.52182 8.07824C5.72517 8.47407 6.00282 8.81265 6.35478 9.09388C6.70673 9.3751 7.09909 9.57302 7.53186 9.68765L7.53968 10.24231C7.56054 11.35164 7.22292 12.25534 6.52684 12.95324C5.83075 13.65114 4.92219 14.00009 3.80116 14.00009C3.15982 14.00009 2.59148 13.87899 2.09613 13.63679C1.60079 13.39467 1.20321 13.06261 0.9034 12.64077C0.60359 12.21885 0.37808 11.74233 0.22687 11.21102C0.07566 10.67981 0.00005 10.10686 0.00005 9.49226C0.03655 9.51834 0.14344 9.59647 0.32072 9.72668C0.498 9.85688 0.65964 9.97272 0.80564 10.07431C0.95163 10.1759 1.10545 10.27093 1.26709 10.35947C1.42873 10.44802 1.54865 10.4923 1.62686 10.4923C1.84064 10.4923 1.98403 10.39596 2.05703 10.2032C2.18738 9.8595 2.33728 9.56655 2.50674 9.32435C2.6762 9.08215 2.8574 8.88422 3.05032 8.73057C3.24324 8.57693 3.47267 8.45323 3.73859 8.35948C4.00451 8.26573 4.27304 8.19933 4.54416 8.16027C4.8153 8.1212 5.14119 8.09386 5.52182 8.07824Z"/></svg>',
    check: createStrokeIcon("M5 12l4 4 10-10", 2.4),
    chevronDown: createStrokeIcon("M6 9l6 6 6-6", 2),
    close: createStrokeIcon("M6 6l12 12M18 6L6 18", 2),
    arrowUp: createStrokeIcon("M12 19V6M6 12l6-6 6 6"),
    eye: createStrokeIcon(
      "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
    ),
    keyboard: createStrokeIcon(
      "M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8",
    ),
    sliders: createStrokeIcon("M4 7h8M16 7h4M4 17h4M12 17h8M14 5v4M10 15v4"),
    info: createStrokeIcon("M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM12 11v6M12 7.5h.01"),
    inspect: createStrokeIcon(
      "M12 3v4M12 17v4M3 12h4M17 12h4M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
    ),
    bolt: createStrokeIcon("M13 3L5 14h6l-1 7 8-11h-6z"),
    layout: createStrokeIcon("M3 4h18v16H3zM3 9h18M9 9v11"),
    window: createStrokeIcon("M3 5h18v14H3zM3 9h18M6.5 7h.01"),
    external:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9 2h5v5h-1.5V4.56L7.53 9.53 6.47 8.47l4.97-4.97H9V2Z"/><path d="M3.5 3H7v1.5H3.5v8h8V9H13v3.5A1.5 1.5 0 0 1 11.5 14h-8A1.5 1.5 0 0 1 2 12.5v-8A1.5 1.5 0 0 1 3.5 3Z"/></svg>',
  });

  /**
   * Navigator bar groups in display order. The bar draws a divider between
   * neighbouring groups that have a visible item.
   */
  const NavigatorGroups = Object.freeze(["context", "destinations", "tools"]);

  /**
   * Navigator bar items in display order within their group. The sandbox
   * switcher and environment badge follow the context items, and the
   * settings button follows the tools. In the labels mode, destinations and
   * items with `showLabel` show their label; every other item stays an icon.
   */
  const NavigatorItems = Object.freeze([
    { id: "organizationButton", label: "Organization", icon: SvgIcons.organization, group: "context" },
    { id: "homePageButton", label: "Home page", icon: SvgIcons.home, group: "context" },
    { id: "buttonRuntime", label: "Runtime", icon: SvgIcons.runtime, group: "destinations", dynamic: true },
    { id: "buttonPagebuilder", label: "Page Builder", icon: SvgIcons.page, group: "destinations", dynamic: true },
    { id: "buttonProcoderMode", label: "Pro-coder-mode", icon: SvgIcons.code, group: "destinations", dynamic: true },
    { id: "backOfficeButton", label: "Backoffice", icon: SvgIcons.backoffice, group: "destinations" },
    { id: "b5Models", label: "B5 models", icon: SvgIcons.model, group: "destinations" },
    { id: "monitoringButton", label: "Monitoring", icon: SvgIcons.monitor, group: "destinations" },
    { id: "playgroundButton", label: "Playground", icon: SvgIcons.playground, group: "destinations" },
    { id: "nextgenActionsButton", label: "Actions", icon: SvgIcons.action, group: "destinations", dynamic: true },
    { id: "nextgenPagesButton", label: "Pages", icon: SvgIcons.nextgenPage, group: "destinations", dynamic: true },
    { id: "nextgenModelsButton", label: "Models", icon: SvgIcons.nextgenModel, group: "destinations", dynamic: true },
    { id: "nextgenLogsButton", label: "Logs", icon: SvgIcons.logs, group: "destinations", dynamic: true },
    { id: "nextgenConfigurationsButton", label: "Configurations", icon: SvgIcons.configurations, group: "destinations", dynamic: true },
    { id: "nextgenRolesButton", label: "Roles and permissions", icon: SvgIcons.roles, group: "destinations", dynamic: true },
    { id: "nextgenTranslationsButton", label: "Translations", icon: SvgIcons.translate, group: "destinations", dynamic: true },
    { id: "nextgenThemeBuilderButton", label: "Theme builder", icon: SvgIcons.theme, group: "destinations", dynamic: true },
    { id: "buttonRuntimeModelSearch", label: "Quick switcher+", icon: SvgIcons.search, group: "tools", dynamic: true, button: true, showLabel: true },
    { id: "buttonCopyBearer", label: "Bearer", icon: SvgIcons.copy, group: "tools", dynamic: true, button: true },
    { id: "buttonRuntimeInspect", label: "Inspect", icon: SvgIcons.inspect, group: "tools", dynamic: true, button: true },
  ]);

  const SettingsTabs = Object.freeze([
    {
      id: "info",
      label: "Info",
      icon: SvgIcons.info,
      description:
        "Application, sandbox and runtime artifact details for the current page.",
    },
    {
      id: "general",
      label: "General",
      icon: SvgIcons.sliders,
      description:
        "Choose which navigation tools are visible and how Quick switcher+ behaves.",
    },
    {
      id: "betty5",
      label: "Betty 5",
      icon: SvgIcons.backoffice,
      description: "Legacy Betty 5 behavior and editor preferences.",
    },
    {
      id: "nextgen",
      label: "Next-gen",
      icon: SvgIcons.bolt,
      description:
        "Action, Page Builder and log tooling for Next-gen applications.",
    },
    {
      id: "uiBuilder",
      label: "UI builder",
      icon: SvgIcons.layout,
      description: "Tools for the Betty 5 UI Builder preview.",
    },
    {
      id: "runtime",
      label: "Runtime",
      icon: SvgIcons.window,
      description: "Runtime navigation, authentication and search behavior.",
    },
    {
      id: "shortcuts",
      label: "Shortcuts",
      icon: SvgIcons.keyboard,
      description: "Capture the keyboard combinations that fit your workflow.",
    },
    {
      id: "settings",
      label: "Script",
      icon: SvgIcons.settings,
      description:
        "Power Browser appearance, settings behavior and reset controls.",
    },
  ]);

  /**
   * A navigation-visibility toggle. Its stored "…Hidden" value is the
   * inverse of the "Show …" switch in the dialog.
   */
  function createShowShortcutToggle({ defaultValue = false, ...definition }) {
    return {
      ...definition,
      type: "toggle",
      defaultValue,
      invertedValue: true,
    };
  }

  function createFeatureFlagToggle({
    key,
    tab,
    section,
    label,
    flag,
    defaultValue = false,
    siteType = SiteType.NEXTGEN,
  }) {
    return {
      key,
      tab,
      section,
      badge: "Feature flag",
      label,
      description: flag,
      type: "toggle",
      defaultValue,
      flag,
      siteTypes: [siteType],
    };
  }

  function createNextgenNavigationToggle(
    key,
    label,
    defaultValue = false,
    destination = `${label} overview`,
  ) {
    return {
      key,
      tab: "nextgen",
      section: "Navigation",
      label: `Show ${label} shortcut`,
      description: `Add the Next-gen ${destination} to the Power Browser navigation bar.`,
      type: "toggle",
      defaultValue,
    };
  }

  const SettingsDefinitions = Object.freeze([
    {
      key: "themeMode",
      tab: "settings",
      section: "Appearance",
      label: "Theme",
      description: "Choose the visual style used across Power Browser surfaces.",
      type: "theme",
      defaultValue: "light",
    },
    {
      key: "iconOnlyMode",
      tab: "settings",
      section: "Appearance",
      label: "Icons only",
      description: "Hide labels in the navigation bar to keep it compact.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "navigationBarStyle",
      tab: "settings",
      section: "Appearance",
      label: "Navigation bar style",
      description:
        "Keep the navigation bar visible or reveal it from the top edge when needed.",
      type: "choice",
      options: [
        { value: "default", label: "Default" },
        { value: "auto-hide", label: "Hidden / Auto-hide" },
      ],
      defaultValue: "default",
    },
    {
      key: "settingsDialogSize",
      tab: "settings",
      section: "Appearance",
      label: "Dialog size",
      description:
        "Choose how much screen space the settings dialog uses.",
      type: "size",
      sizeKind: "dialog",
      defaultValue: "md",
    },
    {
      key: "settingsTextSize",
      tab: "settings",
      section: "Appearance",
      label: "Text size",
      description:
        "Adjust settings text and control sizes for comfortable reading.",
      type: "size",
      sizeKind: "text",
      defaultValue: "md",
    },
    createShowShortcutToggle({
      key: "buttonOrganizationHidden",
      tab: "general",
      section: "Navigation visibility",
      label: "Show Organization shortcut",
      description: "Show the My Betty Blocks application shortcut.",
    }),
    createShowShortcutToggle({
      key: "sandboxSwitcherHidden",
      tab: "general",
      section: "Navigation visibility",
      label: "Show sandbox switcher",
      description: "Show the application-family sandbox selector.",
    }),
    {
      key: "sandboxSwitcherShowApplicationName",
      tab: "general",
      section: "Navigation visibility",
      label: "Show application name in sandbox switcher",
      description:
        "Keep the current application name visible while Icons only is enabled.",
      type: "toggle",
      defaultValue: true,
      enabledWhenIconOnly: true,
    },
    createShowShortcutToggle({
      key: "buttonHomePageHidden",
      tab: "general",
      section: "Navigation visibility",
      label: "Show Home page shortcut",
      description: "Show the runtime home page shortcut.",
    }),
    createShowShortcutToggle({
      key: "buttonPlaygroundHidden",
      tab: "general",
      section: "Navigation visibility",
      label: "Show Playground shortcut",
      description: "Show the GraphQL playground shortcut.",
    }),
    {
      key: "environmentSafetyBadge",
      tab: "general",
      section: "Environment safety",
      label: "Environment badge",
      description: "Show whether the current application is production, sandbox, or branch.",
      type: "toggle",
      defaultValue: false,
    },
    createShowShortcutToggle({
      key: "buttonBackOfficeHidden",
      tab: "betty5",
      section: "Navigation visibility",
      label: "Show Backoffice shortcut",
      description: "Show the Betty 5 back-office shortcut.",
    }),
    createShowShortcutToggle({
      key: "buttonB5Models",
      tab: "betty5",
      section: "Navigation visibility",
      label: "Show B5 models shortcut",
      description: "Show the legacy model overview shortcut.",
      defaultValue: true,
    }),
    createShowShortcutToggle({
      key: "buttonB5Monitoring",
      tab: "betty5",
      section: "Navigation visibility",
      label: "Show Monitoring shortcut",
      description: "Show the application monitoring shortcut.",
    }),
    {
      key: "extraHotfix",
      tab: "betty5",
      section: "Editor preferences",
      label: "Hotfix mode",
      description: "Set overrideSandbox and reload Betty 5 when changed.",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "extraAdvancedMode",
      tab: "betty5",
      section: "Editor preferences",
      label: "Always use advanced mode",
      description: "Set advancedOptions and reload Betty 5 when changed.",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "extraB5Highlighting",
      tab: "betty5",
      section: "Editor preferences",
      label: "Improved action highlighting",
      description: "Keep the selected Betty 5 action clearly highlighted while navigating action stacks.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "extraB5PasswordRevealer",
      tab: "betty5",
      section: "Editor preferences",
      label: "Reveal passwords",
      description: "Reveal masked configuration passwords and blur them until hovered.",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "extraB5VariableSearch",
      tab: "betty5",
      section: "Editor preferences",
      label: "Enhanced variable search",
      description:
        "Add reliable search fields and a wider layout to Betty 5 variable and model browsers.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "extraB5ModernBackoffice",
      tab: "betty5",
      section: "Editor preferences",
      label: "Modern back office style",
      description:
        "Show the classic Betty 5 back office in a cleaner, modern style in the colours of the selected theme, instead of its original look.",
      type: "toggle",
      defaultValue: true,
    },
    createFeatureFlagToggle({
      key: "featureFlagWorkflows",
      tab: "nextgen",
      section: "Actions",
      label: "Workflows",
      flag: "workflows",
    }),
    {
      key: "nextgenEditableActionPlayground",
      tab: "nextgen",
      section: "Actions",
      label: "Editable action playground",
      description:
        "Make test-value playground fields editable and add runtime request headers.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenActionTypeIcons",
      tab: "nextgen",
      section: "Actions",
      label: "Action type icons",
      description:
        "Show whether each action step uses an application, Block Store or native function.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenAlwaysShowActionName",
      tab: "nextgen",
      section: "Actions",
      label: "Always show action name",
      description:
        "Keep each action step's function name visible instead of only showing it on hover.",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "nextgenSubActionAutoName",
      tab: "nextgen",
      section: "Actions",
      label: "Name Sub Action steps automatically",
      description:
        "Set a Sub Action step label to the selected action name when its Action setting is chosen.",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "nextgenDuplicateActionStep",
      tab: "nextgen",
      section: "Actions",
      label: "Duplicate action steps",
      description:
        "Add a Duplicate button to the action-step editor that copies the step and its configuration.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenActionStepQuickActions",
      tab: "nextgen",
      section: "Actions",
      label: "Action step quick actions",
      description:
        "Show quick-action controls above an action step when hovering over it.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenActionStepCopyPaste",
      tab: "nextgen",
      section: "Actions",
      label: "Action step copy and paste",
      description:
        "Add Copy and Paste to the action-step quick actions. Paste requires a matching function type, name and version.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenActionStepHistory",
      tab: "nextgen",
      section: "Actions",
      label: "Action step undo and redo",
      description:
        "Record action-step creates, updates and deletes across reloads and browser restarts, with separate history for each action.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenActionStepHistoryLength",
      tab: "nextgen",
      section: "Actions",
      label: "Action step history length",
      description:
        "Maximum number of action-step changes retained for Undo and Redo.",
      type: "number",
      defaultValue: 20,
      min: 1,
      max: 50,
    },
    createNextgenNavigationToggle("nextgenNavigationActions", "Actions"),
    createNextgenNavigationToggle("nextgenNavigationPages", "Pages"),
    createNextgenNavigationToggle("nextgenNavigationModels", "Models"),
    createNextgenNavigationToggle("nextgenNavigationLogs", "Logs", true),
    createNextgenNavigationToggle("nextgenNavigationConfigurations", "Configurations"),
    createNextgenNavigationToggle("nextgenNavigationRoles", "Roles and permissions"),
    createNextgenNavigationToggle("nextgenNavigationTranslations", "Translations"),
    createNextgenNavigationToggle(
      "nextgenNavigationThemeBuilder",
      "Theme builder",
      false,
      "Theme builder",
    ),
    createShowShortcutToggle({
      key: "buttonRuntimeHidden",
      tab: "nextgen",
      section: "Page builder",
      label: "Show Runtime shortcut",
      description: "Show the current Page Builder page’s runtime shortcut.",
    }),
    createShowShortcutToggle({
      key: "buttonProcoderModeHidden",
      tab: "nextgen",
      section: "Page builder",
      label: "Show Pro-coder-mode shortcut",
      description: "Show the Page Builder to Pro-coder-mode shortcut.",
    }),
    createFeatureFlagToggle({
      key: "featureFlagTreeV1",
      tab: "nextgen",
      section: "Page builder",
      label: "Tree V1",
      flag: "treeV1",
    }),
    createFeatureFlagToggle({
      key: "featureFlagPageScore",
      tab: "nextgen",
      section: "Page builder",
      label: "Page Score",
      flag: "pageScore",
      defaultValue: true,
    }),
    createFeatureFlagToggle({
      key: "featureFlagV1FilterOption",
      tab: "nextgen",
      section: "Page builder",
      label: "Filter Option V1",
      flag: "V1_FILTER_OPTION",
    }),
    createFeatureFlagToggle({
      key: "featureFlagDisplayLogicV1",
      tab: "nextgen",
      section: "Page builder",
      label: "Display Logic V1",
      flag: "DISPLAY_LOGIC_V1",
    }),
    {
      key: "nextgenLogDumpDownloader",
      tab: "nextgen",
      section: "Logs",
      label: "Log dump downloader",
      description:
        "Add a CSV download button to grouped logs using the current filters.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "extraPageUIRemoveUneditableLayer",
      tab: "uiBuilder",
      label: "Remove uneditable layer",
      description: "Remove the pretty-betty-mask overlay from the Betty 5 UI Builder preview.",
      type: "toggle",
      defaultValue: true,
    },
    createShowShortcutToggle({
      key: "buttonPagebuilderHidden",
      tab: "runtime",
      section: "Navigation",
      label: "Show Page Builder shortcut",
      description: "Show the runtime-to-Page-Builder shortcut.",
    }),
    createShowShortcutToggle({
      key: "buttonCopyBearerHidden",
      tab: "runtime",
      section: "Navigation",
      label: "Show Bearer shortcut",
      description: "Show the runtime bearer-token copy button.",
    }),
    createShowShortcutToggle({
      key: "buttonRuntimeInspectHidden",
      tab: "runtime",
      section: "Navigation",
      label: "Show Inspect shortcut",
      description:
        "Show the runtime inspector button. Hold Alt and hover a page to see its page builder components, their options and the page's data.",
    }),
    createFeatureFlagToggle({
      key: "featureFlagInteractionDebug",
      tab: "runtime",
      section: "Debugging",
      label: "Interactions debug",
      flag: "INTERACTIONS_DEBUG",
      defaultValue: true,
      siteType: SiteType.RUNTIME,
    }),
    createShowShortcutToggle({
      key: "buttonRuntimeModelSearchHidden",
      tab: "general",
      section: "Quick switcher+",
      label: "Show Quick switcher+",
      description: "Show the unified navigation and entity switcher button.",
    }),
    {
      key: "runtimeSearchResultTypes",
      tab: "general",
      section: "Quick switcher+",
      label: "Result types",
      description: "Drag result types into priority order and turn off the types you want to hide.",
      type: "sortable-list",
      items: QUICK_SWITCHER_RESULT_TYPES,
      defaultValue: QUICK_SWITCHER_RESULT_TYPES.map(({ id }) => ({
        id,
        enabled: true,
      })),
    },
    {
      key: "extraMenuHideModifier",
      tab: "shortcuts",
      label: "Temporarily hide navigation",
      description: "Hide the navigation bar while this key or key combination is held.",
      type: "shortcut",
      defaultValue: "Shift",
    },
    {
      key: "extraModelSearchShortcut",
      tab: "shortcuts",
      label: "Quick switcher+",
      description: "Open or close Quick switcher+.",
      type: "shortcut",
      defaultValue: "Ctrl+Shift+K",
    },
    {
      key: "extraCommandPaletteShortcut",
      tab: "shortcuts",
      label: "Command palette",
      description: "Search navigation destinations and Power Browser actions.",
      type: "shortcut",
      defaultValue: "Ctrl+Shift+U",
    },
    {
      key: "extraDialogCloseShortcut",
      tab: "shortcuts",
      label: "Close dialogs",
      description: "Close Power Browser dialogs.",
      type: "shortcut",
      defaultValue: "Escape",
    },
    {
      key: "extraMenuToggleShortcut",
      tab: "shortcuts",
      label: "Toggle navigation",
      description: "Show or hide the Power Browser navigation bar.",
      type: "shortcut",
      defaultValue: "Ctrl+Shift+M",
    },
    {
      key: "nextgenActionStepPasteShortcut",
      tab: "shortcuts",
      section: "Next-gen actions",
      label: "Show action-step paste points",
      description:
        "Show the round action-canvas paste buttons while this key or key combination is held.",
      type: "shortcut",
      defaultValue: "Ctrl",
    },
    {
      key: "nextgenActionStepUndoShortcut",
      tab: "shortcuts",
      section: "Next-gen actions",
      label: "Undo action-step change",
      description: "Undo the latest recorded Next-gen action-step change.",
      type: "shortcut",
      defaultValue: "Ctrl+Z",
    },
    {
      key: "nextgenActionStepRedoShortcut",
      tab: "shortcuts",
      section: "Next-gen actions",
      label: "Redo action-step change",
      description: "Redo the latest undone Next-gen action-step change.",
      type: "shortcut",
      defaultValue: "Ctrl+Shift+Z",
    },
  ]);

  // Capture the page's initial grouped-logs request before the async Power
  // Browser initialization begins.
  initializeNextgenLogDownloader();
