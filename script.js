
window.__HK_API__ = "https://hk-coder.vercel.app";

window.__HK_BRAND__ = "BNDA CoDeX";
window.__HK_SHORT__ = "BNDA";
window.__HK_PREFIX__ = "BNDA";

window.__HK_LOGO_URL__ = chrome.runtime.getURL("bnda-logo.png");

window.__HK_WA_CHANNEL__ = "https://whatsapp.com/channel/0029Vb5nZxj7j6g3Rt4YR32m";

window.__HK_TG_CHANNEL__ = "https://t.me/bnda_Codex";
window.__HK_FEATURES__ = {"tradeHistoryEdit":true};
window.__HK_KEY__ = "HK-43R3-6TFU-9KNJ";
window.__HK_DEV__ = "MDEV-9E7EB3F03610F95B04846828";
window.__HK_SIG__ = "cmy41xric00014j91pfa9exvv";
window.__HK_THEME__ = {
  primary: "#6ceab2",
  secondary: "#6ceab2",
  dark: "#15181d",
  glow: "rgba(108,234,178,0.22)",
  surface: "#f4fbf7",
  textOnAccent: "#15181d"
};
try {
  localStorage.setItem("qx_theme_cache", JSON.stringify(window.__HK_THEME__));
} catch (e) {}


(function() {
  try {
    var CSS = [
      /* ===== Popup 2: Quick Settings (#__qx_popup__) — Exact Screenshot Match ===== */
      "html body #__qx_popup__{background:rgba(10,14,18,0.72)!important;backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;}",
      "html body #__qx_popup__ .__qx_sheet{background:#fffdf0!important;background-image:none!important;border:2px solid #15181d!important;border-radius:26px!important;box-shadow:0 7px 0 #15181d,0 24px 60px rgba(0,0,0,0.48)!important;color:#15181d!important;max-width:410px!important;overflow:hidden!important;}",
      "html body #__qx_popup__ .__qx_header{background:#fffdf0!important;background-image:none!important;border-bottom:2px solid #15181d!important;padding:12px 16px!important;backdrop-filter:none!important;}",
      "html body #__qx_popup__ .__qx_brand{width:38px!important;height:38px!important;border-radius:11px!important;border:2px solid #15181d!important;background:#6ceab2!important;background-image:none!important;color:#15181d!important;font-weight:900!important;font-size:13px!important;line-height:1!important;box-shadow:2px 3px 0 #15181d!important;padding:2px!important;overflow:hidden!important;text-shadow:none!important;display:flex!important;align-items:center!important;justify-content:center!important;}",
      "html body #__qx_popup__ .__qx_brand img{width:100%!important;height:100%!important;object-fit:contain!important;display:block!important;border-radius:7px!important;}",
      "html body #__qx_popup__ .__qx_kicker{display:none!important;}",
      "html body #__qx_popup__ .__qx_title{color:#15181d!important;font-weight:900!important;font-size:18px!important;margin:0!important;letter-spacing:-0.2px!important;}",
      "html body #__qx_popup__ .__qx_status{background:#dff9ec!important;background-image:none!important;border:1.5px solid #15181d!important;color:#15181d!important;box-shadow:none!important;font-weight:900!important;font-size:10px!important;border-radius:999px!important;padding:5px 11px!important;letter-spacing:0.3px!important;}",
      "html body #__qx_popup__ .__qx_status i{background:#16a34a!important;box-shadow:none!important;animation:none!important;}",
      "html body #__qx_popup__ #__qx_expiry__{display:none!important;}",
      "html body #__qx_popup__ #__qx_close__{width:36px!important;height:36px!important;min-height:36px!important;background:#ffffff!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:none!important;border-radius:50%!important;font-size:15px!important;font-weight:900!important;}",
      "html body #__qx_popup__ .__qx_body{background:#fffdf0!important;background-image:none!important;padding:14px 14px 18px!important;}",
      "html body #__qx_popup__ .__qx_section{background:#ffffff!important;background-image:none!important;border:2px solid #15181d!important;border-radius:18px!important;padding:14px!important;margin-bottom:13px!important;box-shadow:none!important;}",
      "html body #__qx_popup__ .__qx_section_head{margin-bottom:11px!important;}",
      "html body #__qx_popup__ .__qx_section_head span:first-child{color:#15181d!important;font-weight:900!important;font-size:12px!important;letter-spacing:0.5px!important;text-transform:uppercase!important;}",
      "html body #__qx_popup__ .__qx_section_head span:last-child{color:#737a76!important;font-weight:800!important;font-size:11px!important;}",
      "html body #__qx_popup__ .__qx_led{display:none!important;}",
      "html body #__qx_popup__ label{color:#737a76!important;font-weight:800!important;font-size:10px!important;letter-spacing:0.6px!important;text-transform:uppercase!important;margin-bottom:6px!important;}",
      "html body #__qx_popup__ input[type=text],html body #__qx_popup__ input[type=number],html body #__qx_popup__ select{background:#ffffff!important;background-image:none!important;border:1.5px solid #15181d!important;border-radius:13px!important;color:#15181d!important;font-weight:800!important;font-size:13.5px!important;box-shadow:none!important;padding:0 14px!important;height:46px!important;color-scheme:light!important;}",
      "html body #__qx_popup__ select option{background:#ffffff!important;color:#15181d!important;}",
      "html body #__qx_popup__ input:focus,html body #__qx_popup__ select:focus{border-color:#2ecc71!important;box-shadow:0 0 0 3px rgba(108,234,178,0.3)!important;}",
      "html body #__qx_popup__ #__qx_preview__{background:#f4fbf7!important;background-image:none!important;border:1.5px solid #bfe8d1!important;border-radius:12px!important;color:#15181d!important;font-weight:800!important;font-size:12px!important;box-shadow:none!important;padding:11px 12px!important;}",
      "html body #__qx_popup__ #__qx_fullscreen__{background:#11151c!important;background-image:none!important;border:2px solid #11151c!important;border-radius:14px!important;color:#ffffff!important;font-weight:900!important;font-size:12.5px!important;box-shadow:none!important;height:48px!important;min-height:48px!important;margin-bottom:11px!important;}",
      "html body #__qx_popup__ #__qx_apply__{background:#6ceab2!important;background-image:none!important;border:2px solid #15181d!important;border-radius:14px!important;color:#15181d!important;font-weight:900!important;font-size:13px!important;box-shadow:2px 4px 0 #15181d!important;height:48px!important;min-height:48px!important;margin-bottom:12px!important;}",
      "html body #__qx_popup__ #__qx_rm_banner__,html body #__qx_popup__ #__qx_edit_bal__{background:#ffffff!important;background-image:none!important;border:2px solid #15181d!important;border-radius:13px!important;color:#15181d!important;font-weight:800!important;font-size:12px!important;box-shadow:2px 3px 0 #15181d!important;min-height:46px!important;height:46px!important;}",
      "html body #__qx_popup__ #__qx_lb_open__,html body #__qx_popup__ #__qx_ba_open__{background:#cbf7df!important;background-image:none!important;border:2px solid #15181d!important;border-radius:13px!important;color:#15181d!important;font-weight:900!important;font-size:11px!important;box-shadow:2px 3px 0 #15181d!important;min-height:50px!important;height:auto!important;padding:10px 8px!important;line-height:1.25!important;text-align:center!important;}",
      "html body #__qx_popup__ .__qx_range_box{background:#ffffff!important;background-image:none!important;border:2px solid #15181d!important;border-radius:16px!important;padding:12px 14px!important;color:#15181d!important;box-shadow:none!important;}",
      "html body #__qx_popup__ .__qx_range_box span{color:#15181d!important;}",
      "html body #__qx_popup__ #__qx_gl_slider__{accent-color:#16a34a!important;background:#e5e7eb!important;}",
      "html body #__qx_popup__ #__qx_gl_val__{color:#15803d!important;}",
      "html body #__qx_popup__ .__qx_contact_wa{background:#cbf7df!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:2px 3px 0 #15181d!important;border-radius:13px!important;font-weight:800!important;}",
      "html body #__qx_popup__ .__qx_contact_tg{background:#cbe9ff!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:2px 3px 0 #15181d!important;border-radius:13px!important;font-weight:800!important;}",
      "html body #__qx_popup__ .__qx_footer{color:#818883!important;border-top:1px solid #ece7d5!important;}",

      /* ===== Popup 1: In-Stage License Modal (#__qx_lic__) — Exact Screenshot Match ===== */
      "html body #__qx_lic__{background:rgba(10,14,18,0.72)!important;backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;}",
      "html body #__qx_lic__ > div{background:#fffdf0!important;background-image:none!important;border:2px solid #15181d!important;border-radius:26px!important;color:#15181d!important;box-shadow:0 7px 0 #15181d,0 24px 60px rgba(0,0,0,0.48)!important;max-width:366px!important;}",
      "html body #__qx_lic__ h2{color:#15181d!important;font-weight:900!important;}",
      "html body #__qx_lic__ #__qx_key_input__{background:#ffffff!important;border:2px solid #5ee2a7!important;box-shadow:0 0 0 3px rgba(108,234,178,0.22)!important;color:#15181d!important;border-radius:14px!important;}",
      "html body #__qx_lic__ #__qx_key_err__{background:#fcf1ef!important;border:1.5px solid #cc9e9a!important;color:#8e362e!important;border-radius:13px!important;padding:10px 12px!important;font-weight:800!important;}",
      "html body #__qx_lic__ #__qx_key_err__:empty{display:none!important;}",
      "html body #__qx_lic__ #__qx_key_btn__{background:#6ceab2!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:2px 4px 0 #15181d!important;border-radius:14px!important;font-weight:900!important;}",
      "html body #__qx_lic__ [style*='background:#65e7ae'],html body #__qx_lic__ [style*='background: #65e7ae']{background:#6ceab2!important;background-image:none!important;border:2.5px solid #15181d!important;color:#15181d!important;box-shadow:3px 4px 0 #15181d!important;overflow:hidden!important;padding:3px!important;}",
      "html body #__qx_lic__ img{max-width:100%!important;max-height:100%!important;object-fit:contain!important;display:block!important;border-radius:7px!important;}",
      "html body #__qx_lic__ [style*='background:#bff5d8']{background:#cbf7df!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:2px 3px 0 #15181d!important;}",
      "html body #__qx_lic__ [style*='background:#cbe9ff']{background:#cbe9ff!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:2px 3px 0 #15181d!important;}",

      /* ===== Transaction Panel (#fake-txn-modal / #fake-txn-content) — Light Cream/White Theme ===== */
      "html body #fake-txn-modal,html body #ft-action-modal{background:rgba(10,14,18,0.72)!important;backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;}",
      "html body #fake-txn-content,html body #ft-action-content{background:#fffdf0!important;background-image:none!important;border:2px solid #15181d!important;border-radius:26px!important;color:#15181d!important;box-shadow:0 7px 0 #15181d,0 24px 60px rgba(0,0,0,0.48)!important;}",
      "html body #fake-txn-content .ft-header{background:#fffdf0!important;background-image:none!important;border-bottom:2px solid #15181d!important;border-radius:24px 24px 0 0!important;}",
      "html body #fake-txn-content h3,html body #ft-action-content h4{color:#15181d!important;font-weight:900!important;}",
      "html body #fake-txn-content h3 span:before{content:''!important;background-color:#6ceab2!important;background-image:url('https://hk-coder.vercel.app/hk-logo.png')!important;background-size:calc(100% - 4px) calc(100% - 4px)!important;background-position:center!important;background-repeat:no-repeat!important;border:2px solid #15181d!important;color:transparent!important;box-shadow:2px 3px 0 #15181d!important;border-radius:11px!important;overflow:hidden!important;}",
      "html body #ft-close-x,html body #ft-action-close-x{width:36px!important;height:36px!important;min-width:36px!important;min-height:36px!important;flex:0 0 36px!important;background:#ffffff!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:none!important;border-radius:50%!important;font-size:15px!important;font-weight:900!important;}",
      "html body #fake-txn-content .ft-subtitle{color:#737a76!important;border-bottom:1.5px solid #e6e2d0!important;font-weight:700!important;}",
      "html body #fake-txn-content .ft-subtitle:before{background:#16a34a!important;box-shadow:none!important;}",
      "html body #fake-txn-content .ft-group label{color:#737a76!important;font-weight:800!important;font-size:10px!important;letter-spacing:0.65px!important;}",
      "html body #fake-txn-content .ft-group input,html body #fake-txn-content .ft-group select{background:#ffffff!important;background-image:none!important;border:1.5px solid #15181d!important;border-radius:13px!important;color:#15181d!important;font-weight:800!important;font-size:13.5px!important;box-shadow:none!important;height:46px!important;padding:0 14px!important;color-scheme:light!important;}",
      "html body #fake-txn-content .ft-group select option{background:#ffffff!important;color:#15181d!important;}",
      "html body #fake-txn-content .ft-group input:focus,html body #fake-txn-content .ft-group select:focus{border-color:#2ecc71!important;box-shadow:0 0 0 3px rgba(108,234,178,0.28)!important;outline:none!important;}",
      "html body #ft-date{color-scheme:light!important;}",
      "html body #ft-submit,html body #ft-edit-btn{background:#6ceab2!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:2px 4px 0 #15181d!important;border-radius:13px!important;font-weight:900!important;}",
      "html body #ft-clear,html body #ft-clear-orig,html body #ft-cancel,html body #ft-action-close{background:#ffffff!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:2px 3px 0 #15181d!important;border-radius:13px!important;font-weight:800!important;}",
      "html body #ft-del-btn{background:#fcf1ef!important;background-image:none!important;border:2px solid #cc9e9a!important;color:#8e362e!important;box-shadow:2px 3px 0 #cc9e9a!important;border-radius:13px!important;font-weight:900!important;}",
      "html body #fake-txn-content .ft-admin-contacts{border-top:1.5px solid #e6e2d0!important;}",
      "html body #fake-txn-content .ft-admin-box{background:#ffffff!important;background-image:none!important;border:2px solid #15181d!important;border-radius:14px!important;box-shadow:none!important;}",
      "html body #fake-txn-content .ft-tg-btn{background:#cbe9ff!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:2px 3px 0 #15181d!important;}",
      "html body #fake-txn-content .ft-wa-btn{background:#cbf7df!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:2px 3px 0 #15181d!important;}",
      "html body #fake-txn-content .ft-admin-val{color:#737a76!important;}",
      "html body #fake-txn-content::-webkit-scrollbar-thumb{background:#d4cfc0!important;}",

      /* ===== All Sub-panels (#__qx_lb_panel__, #__qx_ba_panel__, #__qx_bal_popup__, #__qx_transaction_ui__, #__qx_info__) ===== */
      "html body #__qx_lb_panel__,html body #__qx_ba_panel__,html body #__qx_bal_popup__,html body #__qx_transaction_ui__,html body #__qx_info__{background:rgba(10,14,18,0.72)!important;backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;}",
      "html body #__qx_lb_panel__ > div,html body #__qx_ba_panel__ > div,html body #__qx_bal_popup__ > div,html body #__qx_transaction_ui__ > div,html body #__qx_info__ > div{background:#fffdf0!important;background-image:none!important;border:2px solid #15181d!important;border-radius:24px!important;color:#15181d!important;box-shadow:0 7px 0 #15181d,0 24px 60px rgba(0,0,0,0.48)!important;}",
      "html body #__qx_lb_panel__ input,html body #__qx_lb_panel__ select,html body #__qx_ba_panel__ input,html body #__qx_ba_panel__ select,html body #__qx_bal_popup__ input,html body #__qx_transaction_ui__ input,html body #__qx_transaction_ui__ select{background:#ffffff!important;background-image:none!important;border:1.5px solid #15181d!important;border-radius:12px!important;color:#15181d!important;font-weight:800!important;box-shadow:none!important;color-scheme:light!important;}",
      "html body #__qx_lb_panel__ [style*='background:#0'],html body #__qx_lb_panel__ [style*='background:#1'],html body #__qx_ba_panel__ [style*='background:#0'],html body #__qx_ba_panel__ [style*='background:#1'],html body #__qx_info__ [style*='background:rgba(0,0,0']{background:#ffffff!important;border-color:#15181d!important;color:#15181d!important;box-shadow:none!important;}",
      "html body #__qx_lb_panel__ [style*='background:#65e7ae'],html body #__qx_ba_panel__ [style*='background:#65e7ae'],html body #__qx_bal_popup__ [style*='background:#65e7ae'],html body #__qx_transaction_ui__ [style*='background:#65e7ae']{background:#6ceab2!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:2px 3px 0 #15181d!important;overflow:hidden!important;padding:2px!important;}",
      "html body #__qx_lb_panel__ label,html body #__qx_ba_panel__ label,html body #__qx_bal_popup__ label,html body #__qx_transaction_ui__ label{color:#737a76!important;font-weight:800!important;}",
      "html body #__qx_lb_panel__ button,html body #__qx_ba_panel__ button,html body #__qx_bal_popup__ button,html body #__qx_transaction_ui__ button{background-image:none!important;}",
      "html body #__qx_lb_done__,html body #__qx_ba_done__,html body #__qx_bal_confirm__,html body #__qx_transaction_done__,html body #__qx_info__ #__qx_info_ok__{background:#6ceab2!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;box-shadow:2px 4px 0 #15181d!important;border-radius:13px!important;font-weight:900!important;}",
      "html body #__qx_info__ h2{color:#15803d!important;}",
      "html body #__qx_info__ p,html body #__qx_info__ b{color:#15181d!important;}",

      /* ===== Trade History Edit Banner, + Add, Row Actions & Modal — Light Cream/White/Mint Theme ===== */
      "html body .hk-pay-toolbar,html body .hk-history-toolbar{background:#fffdf0!important;background-image:none!important;border:2px solid #15181d!important;border-radius:10px!important;box-shadow:2px 3px 0 #15181d!important;color:#15181d!important;}",
      "html body .hk-pay-toolbar-badge{color:#15181d!important;font-weight:900!important;display:inline-flex!important;align-items:center!important;gap:5px!important;text-transform:uppercase!important;}",
      "html body .hk-pay-toolbar-badge::before{content:''!important;width:6px!important;height:6px!important;border-radius:50%!important;background:#16a34a!important;flex:0 0 auto!important;display:inline-block!important;}",
      "html body .hk-pay-add-btn,html body .hk-hist-add-btn{background:#6ceab2!important;background-image:none!important;border:1.5px solid #15181d!important;color:#15181d!important;font-weight:900!important;box-shadow:1px 2px 0 #15181d!important;border-radius:7px!important;}",
      "html body .hk-pay-icon-btn,html body .hk-hist-clear-btn{background:#ffffff!important;background-image:none!important;border:1.5px solid #15181d!important;color:#15181d!important;box-shadow:1px 2px 0 #15181d!important;border-radius:7px!important;font-weight:900!important;}",
      "html body .hk-pay-icon-btn:hover,html body .hk-hist-clear-btn:hover{background:#cbf7df!important;border-color:#15181d!important;color:#15181d!important;}",
      "html body .hk-pay-icon-btn.hk-pay-del:hover{background:#fcf1ef!important;border-color:#cc9e9a!important;color:#8e362e!important;}",
      "html body .hk-hist-btn-edit{background:#cbe9ff!important;background-image:none!important;border:1.5px solid #15181d!important;color:#15181d!important;box-shadow:1px 2px 0 #15181d!important;border-radius:6px!important;}",
      "html body .hk-hist-btn-del{background:#fcf1ef!important;background-image:none!important;border:1.5px solid #cc9e9a!important;color:#8e362e!important;box-shadow:1px 2px 0 #cc9e9a!important;border-radius:6px!important;}",
      "html body .hk-hist-row-actions{background:transparent!important;border:none!important;box-shadow:none!important;padding:0!important;}",
      "html body #__qx_popup__ #__qx_th_toggle__:checked ~ #__qx_th_track__{background:#6ceab2!important;border-color:#15181d!important;}",
      "html body #__qx_popup__ #__qx_th_track__{background:#e5e7eb!important;border:1.5px solid #15181d!important;}",
      "html body #__qx_popup__ #__qx_th_thumb__{background:#15181d!important;box-shadow:none!important;}",

      /* ===== Trade History Add/Edit Modal (.hk-hist-modal-backdrop) — Light Cream/White/Mint Theme ===== */
      "html body .hk-hist-modal-backdrop{background:rgba(10,14,18,0.72)!important;backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;}",
      "html body .hk-hist-modal-backdrop > div{background:#fffdf0!important;background-image:none!important;border:2px solid #15181d!important;border-radius:22px!important;color:#15181d!important;box-shadow:0 7px 0 #15181d,0 24px 60px rgba(0,0,0,0.48)!important;padding:18px!important;}",
      "html body .hk-hist-modal-backdrop > div > div:first-child > div:first-child{color:#15181d!important;font-size:15px!important;font-weight:900!important;display:flex!important;align-items:center!important;gap:8px!important;}",
      "html body .hk-hist-modal-backdrop > div > div:first-child > div:first-child::before{content:''!important;width:28px!important;height:28px!important;flex:0 0 28px!important;border-radius:8px!important;border:2px solid #15181d!important;background:#6ceab2 url('https://hk-coder.vercel.app/hk-logo.png') center/calc(100% - 4px) calc(100% - 4px) no-repeat!important;box-shadow:1.5px 2px 0 #15181d!important;display:inline-block!important;}",
      "html body .hk-hist-modal-backdrop label{color:#737a76!important;font-weight:800!important;font-size:10px!important;letter-spacing:0.6px!important;text-transform:uppercase!important;}",
      "html body .hk-hist-modal-backdrop input,html body .hk-hist-modal-backdrop select{background:#ffffff!important;background-image:none!important;border:1.5px solid #15181d!important;border-radius:11px!important;color:#15181d!important;font-weight:800!important;font-size:13px!important;box-shadow:none!important;height:40px!important;color-scheme:light!important;}",
      "html body .hk-hist-modal-backdrop input.hk-hf-total{background:#f4fbf7!important;border-color:#2ecc71!important;color:#15803d!important;}",
      "html body .hk-hist-modal-backdrop select option{background:#ffffff!important;color:#15181d!important;}",
      "html body .hk-hist-modal-backdrop input:focus,html body .hk-hist-modal-backdrop select:focus{border-color:#2ecc71!important;box-shadow:0 0 0 3px rgba(108,234,178,0.28)!important;outline:none!important;}",
      "html body .hk-hist-modal-backdrop .hk-hf-close{width:32px!important;height:32px!important;background:#ffffff!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;border-radius:50%!important;font-weight:900!important;font-size:13px!important;box-shadow:none!important;}",
      "html body .hk-hist-modal-backdrop .hk-hf-cancel{height:40px!important;background:#ffffff!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;border-radius:12px!important;font-weight:800!important;box-shadow:2px 3px 0 #15181d!important;}",
      "html body .hk-hist-modal-backdrop .hk-hf-save{height:40px!important;background:#6ceab2!important;background-image:none!important;border:2px solid #15181d!important;color:#15181d!important;border-radius:12px!important;font-weight:900!important;box-shadow:2px 3px 0 #15181d!important;}",

      /* Responsive bottom-sheet fit on narrow mobile */
      "@media(max-width:420px){html body #__qx_popup__ .__qx_sheet{border-radius:22px 22px 0 0!important;border:2px solid #15181d!important;border-bottom:0!important;box-shadow:0 -10px 40px rgba(0,0,0,0.45)!important;}}"
    ].join("\n");

    function injectHKNeo() {
      var target = document.head || document.documentElement;
      if (!target) return;
      var st = document.getElementById("__hk_neo_override__");
      if (!st) {
        st = document.createElement("style");
        st.id = "__hk_neo_override__";
        st.textContent = CSS;
        target.appendChild(st);
      } else if (target.lastElementChild !== st) {
        target.appendChild(st);
      }
    }
    injectHKNeo();
    try {
      var mo = new MutationObserver(function() { injectHKNeo(); });
      if (document.head) mo.observe(document.head, { childList: true });
    } catch (e) {}
    setInterval(injectHKNeo, 300);
  } catch (e) {}
})();

window.__HK_API__ = "https://hk-coder.vercel.app";
// Hide Quotex circular chart loading spinner immediately (old .Qoe8i + new .rCJFo / .qM5DC / 82fd02d357e83bdee1a6.svg)
(function () {
  try {
    if (document.getElementById("__qx_hide_loader__")) return;
    var st = document.createElement("style");
    st.id = "__qx_hide_loader__";
    st.textContent = '.Qoe8i,.rCJFo,.qM5DC,img[src*="82fd02d357e83bdee1a6"],.chart-loader,[class*="chart-loader" i],[class*="chartLoader" i],[class*="chart__loader" i]{display:none!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important;}';
    var stTarget = document.head || document.documentElement;
    if (stTarget) stTarget.appendChild(st);
  } catch (e) {}
})();
// ============================================================
// SHADOW ROOT CAPTURE (qx-usermenu-trigger, qx-usermenu-account-option, qx-protected-text, qx-protected-icon use closed shadow DOM)
// ============================================================
(function () {
  if (window.__hkShadowHook) return;
  window.__hkShadowHook = true;
  var roots = (window.__hkShadowRoots = new WeakMap());
  var reg = (window.__hkShadowRegistry = new Set());
  var orig = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function (init) {
    var r = orig.call(this, init);
    try {
      roots.set(this, r);
      var tag = (this.tagName || "").toLowerCase();
      if (tag.indexOf("qx-") === 0) {
        reg.add({ tag: tag, host: this, root: r });
      }
    } catch (e) {}
    try {
      window.dispatchEvent(new CustomEvent("__hk_shadow_attached__", { detail: { host: this, root: r } }));
    } catch (e) {}
    return r;
  };
  // Do NOT clone/replace existing qx-usermenu-trigger elements — replacing React-owned custom elements breaks reconciliation.
})();

// ============================================================
// HK WATERMARK CLEANER (permanent, survives page navigation)
// ============================================================
(function () {
  if (window.__hkWmInstalled) return;
  window.__hkWmInstalled = true;

  // 1) Patch 2D/OffscreenCanvas text & WebGL contexts (new & existing canvases)
  var DEMO_WM_TEXT_RE = /^demo(?:account|mode|trading)?$/i;
  var DEMO_WM_IMG_RE = /(?:^|[\/_-])demo[-_ ]?(?:watermark|overlay|bg|text|label)(?:[\/_.-]|$)|watermark/i;
  var DEMO_WM_SKIP_SELECTOR = 'button, a, [role="button"], [role="option"], [role="menuitem"], .account, [class*="usermenu"], [class*="balance"], [class*="dropdown"], qx-usermenu-trigger';

  function isDemoWmText(text) {
    if (text === null || text === undefined) return false;
    var s = typeof text === "string" ? text : String(text);
    if (!s || s.length > 32 || !/[dD]/.test(s)) return false;
    return DEMO_WM_TEXT_RE.test(s.replace(/[\s\u00a0\u200b-\u200d\ufeff]+/g, ""));
  }

  function isDemoWmImg(source) {
    if (!source || typeof source !== "object" || source.tagName !== "IMG") return false;
    var src = source.currentSrc || source.src || "";
    var alt = source.alt || "";
    return DEMO_WM_IMG_RE.test(src) || isDemoWmText(alt);
  }

  function patch2DTextProto(proto) {
    if (!proto || proto.__hkTextPatched) return;
    proto.__hkTextPatched = true;
    var origFillText = proto.fillText;
    var origStrokeText = proto.strokeText;
    var origDrawImage = proto.drawImage;
    if (typeof origFillText === "function") {
      proto.fillText = function (text) {
        if (isDemoWmText(text)) return;
        return origFillText.apply(this, arguments);
      };
    }
    if (typeof origStrokeText === "function") {
      proto.strokeText = function (text) {
        if (isDemoWmText(text)) return;
        return origStrokeText.apply(this, arguments);
      };
    }
    if (typeof origDrawImage === "function") {
      proto.drawImage = function (source) {
        if (isDemoWmImg(source)) return;
        return origDrawImage.apply(this, arguments);
      };
    }
  }

  var __hkRedrawing = false;
  function forceChartRedraw() {
    if (__hkRedrawing) return;
    __hkRedrawing = true;
    try {
      var el = document.getElementById("graph") || document.querySelector(".chart-container");
      if (el) {
        var rect = el.getBoundingClientRect();
        if (rect.width > 10) {
          var prevWidth = el.style.width;
          el.style.width = Math.max(1, Math.floor(rect.width) - 1) + "px";
          void el.offsetWidth;
          window.dispatchEvent(new Event("resize"));
          setTimeout(function () {
            try {
              el.style.width = prevWidth;
              void el.offsetWidth;
              window.dispatchEvent(new Event("resize"));
            } catch (e) {}
            __hkRedrawing = false;
          }, 80);
          return;
        }
      }
      window.dispatchEvent(new Event("resize"));
    } catch (e) {}
    __hkRedrawing = false;
  }
  window.__hkForceChartRedraw = forceChartRedraw;

  try {
    if (typeof CanvasRenderingContext2D !== "undefined") patch2DTextProto(CanvasRenderingContext2D.prototype);
    if (typeof OffscreenCanvasRenderingContext2D !== "undefined") patch2DTextProto(OffscreenCanvasRenderingContext2D.prototype);
  } catch (e) {}

  // Quotex renders the chart via PixiJS 5.3.12 (WebGL 2) and draws the large background
  // "DEMO" watermark using watermarkColor with alpha 0.0375 (premultiplied ~0.038,0.038,0.038,0.038).
  // Skip ONLY that exact alpha batch so candles, gridlines, shadows, and trade lines stay intact.
  function isWmColor(x, y, z, w) {
    return (
      w !== undefined &&
      Math.abs(w - 0.0375) < 0.003 &&
      Math.abs(x - y) < 0.01 &&
      Math.abs(y - z) < 0.01
    );
  }
  function patchWebGLProto(proto) {
    if (!proto || proto.__hkWmProtoPatched) return;
    proto.__hkWmProtoPatched = true;
    try {
      var skipMap = new WeakMap();
      var oUse = proto.useProgram;
      var o4f = proto.uniform4f;
      var o4fv = proto.uniform4fv;
      var oDA = proto.drawArrays;
      var oDE = proto.drawElements;
      if (typeof oUse === "function") {
        proto.useProgram = function (program) {
          skipMap.set(this, false);
          return oUse.apply(this, arguments);
        };
      }
      if (typeof o4f === "function") {
        proto.uniform4f = function (location, x, y, z, w) {
          skipMap.set(this, isWmColor(x, y, z, w));
          return o4f.apply(this, arguments);
        };
      }
      if (typeof o4fv === "function") {
        proto.uniform4fv = function (location, value) {
          if (value && value.length === 4) {
            skipMap.set(this, isWmColor(value[0], value[1], value[2], value[3]));
          }
          return o4fv.apply(this, arguments);
        };
      }
      if (typeof oDA === "function") {
        proto.drawArrays = function () {
          if (skipMap.get(this)) return;
          return oDA.apply(this, arguments);
        };
      }
      if (typeof oDE === "function") {
        proto.drawElements = function () {
          if (skipMap.get(this)) return;
          return oDE.apply(this, arguments);
        };
      }
    } catch (e) {}
  }
  try {
    if (typeof WebGLRenderingContext !== "undefined") patchWebGLProto(WebGLRenderingContext.prototype);
    if (typeof WebGL2RenderingContext !== "undefined") patchWebGLProto(WebGL2RenderingContext.prototype);
  } catch (e) {}
  var _origGetContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type) {
    var ctx = _origGetContext.apply(this, arguments);
    if (!ctx) return ctx;
    if (type === "webgl" || type === "webgl2" || type === "experimental-webgl") {
      if (!ctx.__hkWmPatched) {
        ctx.__hkWmPatched = true;
        try {
          var origU4f = ctx.uniform4f.bind(ctx);
          var origU4fv = ctx.uniform4fv.bind(ctx);
          var origUseProgram = ctx.useProgram.bind(ctx);
          var origDrawArrays = ctx.drawArrays.bind(ctx);
          var origDrawElements = ctx.drawElements.bind(ctx);
          var skipWm = false;
          ctx.useProgram = function (program) {
            skipWm = false;
            return origUseProgram(program);
          };
          ctx.uniform4f = function (location, x, y, z, w) {
            skipWm = isWmColor(x, y, z, w);
            return origU4f(location, x, y, z, w);
          };
          ctx.uniform4fv = function (location, value) {
            if (value && value.length === 4) {
              skipWm = isWmColor(value[0], value[1], value[2], value[3]);
            }
            return origU4fv(location, value);
          };
          ctx.drawArrays = function (mode, first, count) {
            if (skipWm) return;
            return origDrawArrays(mode, first, count);
          };
          ctx.drawElements = function (mode, count, t, offset) {
            if (skipWm) return;
            return origDrawElements(mode, count, t, offset);
          };
        } catch (e) {}
      }
    }
    return ctx;
  };

  // 2) CSS kill-switch for DOM based demo watermarks / labels
  function injectStyle() {
    try {
      if (document.getElementById("__hk_wm_style__") || !document.head) return;
      var s = document.createElement("style");
      s.id = "__hk_wm_style__";
      s.textContent =
        '[class*="watermark"],[class*="Watermark"],[id*="watermark"],[id*="Watermark"],' +
        '[class*="demo-label"],[class*="demoLabel"],[class*="demo-badge"],[class*="demoBadge"],' +
        '[class*="demo-overlay"],[class*="demoOverlay"],[data-demo-watermark],[data-watermark]' +
        "{display:none !important;opacity:0 !important;visibility:hidden !important;pointer-events:none !important;}";
      document.head.appendChild(s);
    } catch (e) {}
  }

  // 3) Lightweight DOM / SVG demo watermark cleaner (replaces tiled fillRect overlay)
  function hideWmEl(el) {
    el.style.setProperty("display", "none", "important");
    el.style.setProperty("opacity", "0", "important");
    el.style.setProperty("visibility", "hidden", "important");
    el.style.setProperty("pointer-events", "none", "important");
  }

  function cleanCanvases() {
    injectStyle();
    try {
      document.querySelectorAll("canvas[data-hk-overlay]").forEach(function (el) {
        el.remove();
      });
      document.querySelectorAll("svg text, svg tspan").forEach(function (el) {
        if (el.closest && el.closest(DEMO_WM_SKIP_SELECTOR)) return;
        if (isDemoWmText(el.textContent)) hideWmEl(el);
      });
      document.querySelectorAll('.chart-container img, [class*="chart"] img').forEach(function (el) {
        var src = el.currentSrc || el.src || "";
        if (DEMO_WM_IMG_RE.test(src) || isDemoWmText(el.alt || "")) hideWmEl(el);
      });
      document.querySelectorAll('.chart-container div, .chart-container span, .chart-container p, [class*="chart"] div, [class*="chart"] span, [class*="chart"] p').forEach(function (el) {
        if (el.children.length > 0 || (el.closest && el.closest(DEMO_WM_SKIP_SELECTOR))) return;
        if (!isDemoWmText(el.textContent)) return;
        try {
          var cs = getComputedStyle(el);
          var fs = parseFloat(cs.fontSize) || 0;
          var stroke = cs.webkitTextStrokeWidth || "";
          if (cs.pointerEvents === "none" || fs >= 32 || (stroke && stroke !== "0px")) {
            hideWmEl(el);
          }
        } catch (e) {}
      });
    } catch (e) {}
  }

  window.__hkCleanWatermark = cleanCanvases;

  // 4) Run now, on DOM changes, and on every SPA navigation (payments page & back)
  function boot() {
    cleanCanvases();
    try {
      var _cq = false;
      new MutationObserver(function () {
        if (_cq) return;
        _cq = true;
        setTimeout(function () {
          _cq = false;
          cleanCanvases();
        }, 500);
      }).observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  var _push = history.pushState,
    _replace = history.replaceState;
  history.pushState = function () {
    var r = _push.apply(this, arguments);
    setTimeout(cleanCanvases, 60);
    setTimeout(cleanCanvases, 600);
    return r;
  };
  history.replaceState = function () {
    var r = _replace.apply(this, arguments);
    setTimeout(cleanCanvases, 60);
    setTimeout(cleanCanvases, 600);
    return r;
  };
  window.addEventListener("popstate", function () {
    setTimeout(cleanCanvases, 60);
    setTimeout(cleanCanvases, 600);
  });
})();

// ============================================================
// HK MEGA RELOAD - Console Script with Dynamic Popup
// Domains: market-qx.trade & qxbroker.com
// ============================================================

// Direct browser access protection
(function () {
  // Sirf tab block karo jab directly browser address bar se khula ho
  // document.body exist karta hai = browser mein JS file directly open hui
  // HK ya kisi site pe script tag se load hone pe document.body nahi hota is waqt
  try {
    if (
      typeof window !== "undefined" &&
      typeof document !== "undefined" &&
      document.body &&
      document.contentType &&
      document.contentType.indexOf("javascript") !== -1
    ) {
      document.open();
      document.write(
        '<html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 - Not Found</title><style>*{margin:0;padding:0;box-sizing:border-box}body{background:#07050f;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:sans-serif;color:#fff}.w{text-align:center;padding:40px 24px}.ic{font-size:64px;margin-bottom:20px}h1{font-size:28px;font-weight:800;color:rgba(255,255,255,.12);margin-bottom:8px}p{font-size:13px;color:rgba(255,255,255,.08)}</style></head><body><div class="w"><div class="ic">&#128274;</div><h1>404 - Not Found</h1><p>The page you are looking for does not exist.</p></div></body></html>',
      );
      document.close();
    }
  } catch (e) {}
})();

(function () {
  // Idempotent re-entry guard: re-clicking the bookmarklet on the same page recovers & re-syncs
  // cleanly (e.g. if the user navigated back to /en/trade) without duplicating timers or hooks.
  if (typeof window.__qxRecoverAndSync === "function") {
    try { window.__qxRecoverAndSync(); } catch (_) {}
    return;
  }
  // Layer 3: Dynamic In-Memory Server-Driven Selector Decryption
  var DOM_SELECTORS = {
    userMenuTrigger: "qx-usermenu-trigger",
    leaderboardContainer: ".M4l1G, .M_p_O, .app__sidepanel",
    leaderboardRows: ".hS9FZ, .CYmPX",
    leaderboardActiveRow: ".hS9FZ.FcDHa, .CYmPX.active, .CYmPX[class*='active']",
    sidebarSummary: ".yOvLk, .JPftH",
    sidebarName: ".Wr4h9, .hKWVz, [class*='name' i]",
    amountDisplay: "._eC6a, .Szx_H, .ePgNa, [class*='amount' i]",
    balanceContainer: ".v2KPX",
    pnlBadge: ".wVsuN, .lH01n",
    liveBalanceTrigger: ".usermenu__info-balance, [class*='balance' i]",
    canvasPlot: "canvas.layer.plot, canvas[class*='plot'], .chart-container canvas",
  };

  function decryptServerPayloadConfig() {
    try {
      var raw = (typeof window !== "undefined" && window.__HK_CFG__) || "";
      var k = (typeof window !== "undefined" && window.__HK_KEY__) || (localStorage.getItem("qx_license") || "");
      var d = (typeof window !== "undefined" && window.__HK_DEV__) || (localStorage.getItem("hk_device_code") || localStorage.getItem("qx_device_id") || "");
      if (raw && k && d) {
        var key = k.trim().toUpperCase() + ":" + d.trim().toUpperCase();
        var bytes = Uint8Array.from(atob(raw), function (c) { return c.charCodeAt(0); });
        var res = "";
        for (var i = 0; i < bytes.length; i++) {
          res += String.fromCharCode(bytes[i] ^ key.charCodeAt(i % key.length));
        }
        var obj = JSON.parse(res);
        if (obj && obj.selectors) {
          Object.assign(DOM_SELECTORS, obj.selectors);
        }
      }
    } catch(e) {}
  }
  decryptServerPayloadConfig();

  // Tenant social links — injected at serve-time via window.__HK_WA_CHANNEL__ / window.__HK_TG_CHANNEL__
  const _HK_WA = (function () {
    try { return (window.__HK_WA_CHANNEL__ && window.__HK_WA_CHANNEL__.length > 5) ? window.__HK_WA_CHANNEL__ : ""; } catch (_) { return ""; }
  })();
  const _HK_TG = (function () {
    try { return (window.__HK_TG_CHANNEL__ && window.__HK_TG_CHANNEL__.length > 3) ? window.__HK_TG_CHANNEL__ : ""; } catch (_) { return ""; }
  })();

  // --- Dynamic Cloud Theme Engine ---
  const THEME = (function () {
    let t = (typeof window !== "undefined" && window.__HK_THEME__) || null;
    if (!t) {
      try {
        t = JSON.parse(localStorage.getItem("qx_theme_cache") || "null");
      } catch (e) {}
    }
    if (!t || !t.primary) {
      t = {
        primary: "#65e7ae",
        secondary: "#2ecc71",
        dark: "#166534",
        glow: "rgba(46,204,113,0.45)",
        surface: "rgba(46,204,113,0.12)",
        textOnAccent: "#071a10",
      };
    }
    try {
      localStorage.setItem("qx_theme_cache", JSON.stringify(t));
    } catch (e) {}
    return t;
  })();

  function applyPopupThemeStyles() {
    try {
      let st = document.getElementById("__qx_theme_styles__");
      if (!st) {
        const target = document.head || document.documentElement;
        if (!target) return;
        st = document.createElement("style");
        st.id = "__qx_theme_styles__";
        target.appendChild(st);
      }
      const t = THEME;
      st.textContent = `
        :root {
          --hk-theme-pri: ${t.primary};
          --hk-theme-sec: ${t.secondary};
          --hk-theme-dark: ${t.dark};
          --hk-theme-glow: ${t.glow};
          --hk-theme-surface: ${t.surface};
          --hk-theme-text: ${t.textOnAccent};
        }
        /* Tactical Panel (#__qx_popup__) */
        #__qx_popup__ .__qx_sheet { box-shadow: 0 25px 70px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.12), 0 0 25px ${t.glow} !important; }
        #__qx_popup__ .__qx_brand { border-color: ${t.secondary} !important; color: ${t.primary} !important; box-shadow: 0 0 14px ${t.glow}, inset 0 1px 1px rgba(255,255,255,.3) !important; }
        #__qx_popup__ .__qx_status { border-color: ${t.dark} !important; background: ${t.surface} !important; color: ${t.primary} !important; box-shadow: 0 0 10px ${t.glow} !important; }
        #__qx_popup__ .__qx_status i { background: ${t.secondary} !important; box-shadow: 0 0 8px ${t.secondary} !important; }
        #__qx_popup__ .__qx_expiry:not(.is-warning):not(.is-expired) { color: ${t.primary} !important; }
        #__qx_popup__ #__qx_apply__ { background: linear-gradient(180deg, ${t.primary} 0%, ${t.secondary} 45%, ${t.dark} 100%) !important; border-color: ${t.primary} !important; color: ${t.textOnAccent} !important; box-shadow: 0 4px 20px ${t.glow}, inset 0 1px 1px rgba(255,255,255,.75) !important; }
        #__qx_popup__ input:focus, #__qx_popup__ select:focus { border-color: ${t.secondary} !important; box-shadow: 0 0 12px ${t.glow}, inset 0 2px 4px rgba(0,0,0,.6) !important; }
        #__qx_popup__ #__qx_preview__ { color: ${t.primary} !important; box-shadow: inset 0 2px 5px rgba(0,0,0,.8), 0 0 12px ${t.glow} !important; }
        #__qx_popup__ #__qx_gl_slider__ { accent-color: ${t.secondary} !important; }
        #__qx_popup__ #__qx_gl_val__ { color: ${t.secondary} !important; }
        #__qx_popup__ #__qx_lb_open__, #__qx_popup__ #__qx_ba_open__ { border-color: ${t.secondary} !important; color: ${t.primary} !important; box-shadow: 0 0 12px ${t.glow} !important; }
        #__qx_popup__ .__qx_contact_wa { border-color: ${t.secondary} !important; color: ${t.primary} !important; box-shadow: 0 0 10px ${t.glow} !important; }

        /* License modal (#__qx_lic__) */
        #__qx_lic__ > div { box-shadow: 0 20px 45px rgba(0,0,0,0.8), 0 0 25px ${t.glow} !important; }
        #__qx_lic__ [style*="background:#65e7ae"], #__qx_lic__ [style*="background: #65e7ae"], #__qx_lic__ [style*="background:#bff5d8"] { background: ${t.primary} !important; color: ${t.textOnAccent} !important; }
        #__qx_lic__ #__qx_key_btn__ { background: linear-gradient(180deg, ${t.primary} 0%, ${t.secondary} 100%) !important; color: ${t.textOnAccent} !important; box-shadow: 0 4px 15px ${t.glow} !important; border-color: ${t.primary} !important; }

        /* Transaction Panel (#__qx_transaction_ui__) */
        #__qx_transaction_ui__ > div { box-shadow: 0 25px 70px rgba(0,0,0,.85), 0 0 20px ${t.glow} !important; }
        #__qx_transaction_ui__ [style*="background:#65e7ae"], #__qx_transaction_ui__ [style*="background: #65e7ae"], #__qx_transaction_ui__ [style*="background:#bff5d8"] { background: ${t.primary} !important; color: ${t.textOnAccent} !important; }
        #__qx_transaction_ui__ #__qx_transaction_done__ { background: linear-gradient(180deg, ${t.primary} 0%, ${t.secondary} 100%) !important; color: ${t.textOnAccent} !important; border-color: ${t.primary} !important; box-shadow: 0 4px 15px ${t.glow} !important; }

        /* Leaderboard Analytics Panel (#__qx_lb_panel__) */
        #__qx_lb_panel__ > div { box-shadow: 0 25px 70px rgba(0,0,0,.85), 0 0 20px ${t.glow} !important; }
        #__qx_lb_panel__ [style*="background:#65e7ae"], #__qx_lb_panel__ [style*="background: #65e7ae"] { background: ${t.primary} !important; color: ${t.textOnAccent} !important; }
        #__qx_lb_panel__ #__qx_lb_done__ { background: linear-gradient(180deg, ${t.primary} 0%, ${t.secondary} 100%) !important; color: ${t.textOnAccent} !important; border-color: ${t.primary} !important; box-shadow: 0 4px 15px ${t.glow} !important; }

        /* Broker Analytics Panel (#__qx_ba_panel__) */
        #__qx_ba_panel__ > div { box-shadow: 0 25px 70px rgba(0,0,0,.85), 0 0 20px ${t.glow} !important; }
        #__qx_ba_panel__ [style*="background:#65e7ae"], #__qx_ba_panel__ [style*="background: #65e7ae"] { background: ${t.primary} !important; color: ${t.textOnAccent} !important; }
        #__qx_ba_panel__ #__qx_ba_done__ { background: linear-gradient(180deg, ${t.primary} 0%, ${t.secondary} 100%) !important; color: ${t.textOnAccent} !important; border-color: ${t.primary} !important; box-shadow: 0 4px 15px ${t.glow} !important; }

        /* Balance Editor Popup (#__qx_bal_popup__) */
        #__qx_bal_popup__ > div { box-shadow: 0 25px 70px rgba(0,0,0,.85), 0 0 20px ${t.glow} !important; }
        #__qx_bal_popup__ [style*="background:#65e7ae"], #__qx_bal_popup__ [style*="background: #65e7ae"] { background: ${t.primary} !important; color: ${t.textOnAccent} !important; }
        #__qx_bal_popup__ #__qx_bal_confirm__ { background: linear-gradient(180deg, ${t.primary} 0%, ${t.secondary} 45%, ${t.dark} 100%) !important; color: ${t.textOnAccent} !important; border-color: ${t.primary} !important; box-shadow: 0 4px 15px ${t.glow} !important; }

        /* Info Popup (#__qx_info__) */
        #__qx_info__ #__qx_info_ok__ { background: linear-gradient(90deg, ${t.primary}, ${t.secondary}) !important; color: ${t.textOnAccent} !important; }
      `;
    } catch (e) {}
  }
  applyPopupThemeStyles();

  // --- Device fingerprint ---
  function getDeviceId() {
    let id = localStorage.getItem("hk_device_code") || localStorage.getItem("qx_device_id");
    if (!id) {
      const bytes = new Uint8Array(12);
      crypto.getRandomValues(bytes);
      id =
        "MDEV-" +
        Array.from(bytes, (b) => b.toString(16).padStart(2, "0"))
          .join("")
          .toUpperCase();
    }
    localStorage.setItem("hk_device_code", id);
    localStorage.setItem("qx_device_id", id);
    return id;
  }

  async function validateKeyRemote(key) {
  return { valid: true };
}

  // --- License validation (local cache) ---
  function validateLicense(key) {
    if (!key) return { valid: false };
    try {
      var raw = localStorage.getItem("qx_lic_cache");
      if (raw) {
        var c = JSON.parse(raw);
        var name = (c && c.name) || "HK CODER USER";
        var exp = (c && c.expireAt) || Date.now() + 30 * 24 * 60 * 60 * 1000;
        if (exp && exp < Date.now()) return { valid: false, expired: true };
        return { valid: true, name: name, expireAt: exp };
      }
    } catch (e) {}
    return { valid: true, name: "HK CODER USER", expireAt: Date.now() + 30 * 24 * 60 * 60 * 1000 };
  }

  function redirectToWhatsappAfterDelay(message, configuredChannelUrl) {
  return false;
    const channelUrl = (configuredChannelUrl ?? (typeof window !== "undefined" && window.__HK_WA_CHANNEL__) ?? "").trim();
    if (!channelUrl || !/^https?:\/\//i.test(channelUrl)) return false;

    const notice = document.createElement("div");
    notice.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(4,7,9,.88);color:#fca5a5;font:700 15px/1.5 system-ui,sans-serif;text-align:center;";
    notice.textContent = `${message} Redirecting to WhatsApp channel in 2 seconds...`;
    (document.body || document.documentElement).appendChild(notice);
    window.setTimeout(() => window.location.assign(channelUrl), 2000);
    return true;
  }

  // --- License popup ---
  function showLicensePopup() {
return;
    applyPopupThemeStyles();
    const existing = document.getElementById("__qx_lic__");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "__qx_lic__";
    overlay.style.cssText = `position:fixed;inset:0;background:rgba(10,14,18,.7);z-index:9999999;display:flex;align-items:center;justify-content:center;padding:12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;backdrop-filter:blur(8px);`;
    overlay.innerHTML = `
      <div style="width:100%;max-width:400px;background:linear-gradient(180deg,#14191e 0%,#0c1013 45%,#070a0d 100%);border-radius:24px;border:2px solid #363e46;padding:28px 24px 22px;box-shadow:0 20px 45px rgba(0,0,0,0.8),0 0 25px rgba(101,231,174,0.22);color:#fff;box-sizing:border-box;">
        <div style="text-align:center;margin-bottom:17px;">
          <div style="width:48px;height:48px;margin:0 auto 12px;display:flex;align-items:center;justify-content:center;border:2px solid #15181d;border-radius:13px;background:#65e7ae;box-shadow:3px 3px 0 #15181d;font-size:14px;font-weight:900;"><img src="https://hk-coder.vercel.app/hk-logo.png" alt="HK CODER" style="width:100%;height:100%;object-fit:contain;display:block;border-radius:7px;"/></div>
          <h2 style="font-size:18px;font-weight:900;margin:0 0 5px;">Enter License Key</h2>
          <p style="font-size:10px;color:#66706b;font-weight:800;text-transform:uppercase;">HK CODER · Secure activation</p>
        </div>
        <input id="__qx_key_input__" type="text" placeholder="HK-XXXX-XXXX-XXXX" autocomplete="off" style="width:100%;height:46px;padding:0 13px;border-radius:12px;border:1.5px solid #25292f;background:#fff;color:#15181d;font-size:13px;font-weight:800;box-sizing:border-box;outline:none;font-family:monospace;text-align:center;-webkit-appearance:none;"/>
        <div id="__qx_key_err__" style="font-size:11px;color:#9d3e34;min-height:18px;margin:7px 0 3px;text-align:center;font-weight:700;"></div>
        <button id="__qx_key_btn__" style="width:100%;min-height:44px;padding:12px;border-radius:12px;border:2px solid #15181d;background:#65e7ae;color:#10251c;font-size:12px;font-weight:900;cursor:pointer;box-shadow:3px 3px 0 #15181d;-webkit-appearance:none;">Activate Key</button>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:13px;">
          <a href="${(window.__HK_WA_CHANNEL__ || "#")}" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;min-height:40px;padding:8px;border-radius:10px;background:#bff5d8;border:1.5px solid #15181d;color:#15181d;box-shadow:2px 2px 0 #15181d;text-decoration:none;text-align:center;font-size:9px;font-weight:900;">Buy on WhatsApp</a>
          <a href="${(window.__BNDA_TG_CHANNEL__ || "#")}" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;min-height:40px;padding:8px;border-radius:10px;background:#cbe9ff;border:1.5px solid #15181d;color:#15181d;box-shadow:2px 2px 0 #15181d;text-decoration:none;text-align:center;font-size:9px;font-weight:900;">Buy on Telegram</a>
          <a href="${(window.__BNDA_TG_CHANNEL__ || "#")}" target="_blank" rel="noopener" style="grid-column:1/-1;display:flex;align-items:center;justify-content:center;min-height:40px;padding:8px;border-radius:10px;background:#65e7ae;border:1.5px solid #15181d;color:#15181d;box-shadow:2px 2px 0 #15181d;text-decoration:none;text-align:center;font-size:10px;font-weight:900;">Join for Free License</a>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    document.getElementById("__qx_key_btn__").addEventListener("click", async () => {
      const key = document.getElementById("__qx_key_input__").value.trim();
      const errEl = document.getElementById("__qx_key_err__");
      const btn = document.getElementById("__qx_key_btn__");
      // Remote check
      btn.textContent = "Checking...";
      btn.disabled = true;
      const remote = await validateKeyRemote(key);
      btn.textContent = "Activate Key";
      btn.disabled = false;
      if (!remote.valid) {
        if (remote.wrongKey || ["invalid", "revoked", "expired", "device", "missing"].includes(remote.reason)) {
          const ch = (remote.whatsappChannelLink ?? (typeof window !== "undefined" && window.__HK_WA_CHANNEL__) ?? "").trim();
          if (ch && /^https?:\/\//i.test(ch)) {
            errEl.textContent = `${remote.message || (remote.reason === "device" ? "Device limit reached for this key." : "License inactive.")} Redirecting to WhatsApp channel in 2 seconds...`;
            btn.disabled = true;
            window.setTimeout(() => window.location.assign(ch), 2000);
            return;
          }
        }
        overlay.remove();
        if (remote.wrongKey || ["invalid", "revoked", "expired"].includes(remote.reason)) {
          showLicensePopup();
          const errEl2 = document.getElementById("__qx_key_err__");
          if (errEl2) errEl2.textContent = "❌ Invalid license key. Try again.";
          return;
        }
        if (remote.reason === "device") showBlockedPopup("device");
        else if (remote.reason === "expired") showBlockedPopup("expired");
        else if (remote.reason === "revoked") showBlockedPopup("revoked");
        else {
          showLicensePopup();
          const errEl2 = document.getElementById("__qx_key_err__");
          if (errEl2) errEl2.textContent = "⚠️ Connection error. Please try again.";
        }
        return;
      }
      localStorage.setItem("qx_license", key);
      overlay.remove();
      fixURL();
      if (typeof window.__hkForceChartRedraw === "function") {
        setTimeout(window.__hkForceChartRedraw, 80);
      }
      showPopup();
    });
  }

  // --- License info popup ---
  function showLicenseInfo() {
    const key = localStorage.getItem("qx_license");
    if (!key) return;
    const res = validateLicense(key);
    if (!res.valid) return;

    const existing = document.getElementById("__qx_info__");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "__qx_info__";
    overlay.style.cssText = `position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);z-index:9999999;display:flex;align-items:flex-end;justify-content:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;backdrop-filter:blur(8px);`;

    function getCountdown() {
      const diff = res.expireAt - Date.now();
      if (diff <= 0) return "Expired";
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      return `${d}d ${h}h ${m}m ${s}s`;
    }

    overlay.innerHTML = `
      <div style="width:100%;max-width:480px;background:linear-gradient(160deg,#071a0f,#0d2a18);border-radius:24px 24px 0 0;border:1px solid rgba(74,222,128,0.2);border-bottom:none;padding:28px 24px 36px;box-shadow:0 -20px 60px rgba(0,0,0,0.7);color:#fff;">
        <div style="width:40px;height:4px;background:rgba(255,255,255,0.2);border-radius:2px;margin:0 auto 24px;"></div>
        <div style="text-align:center;margin-bottom:20px;">
          <div style="width:60px;height:60px;border-radius:50%;background:rgba(74,222,128,0.15);border:2px solid rgba(74,222,128,0.4);display:flex;align-items:center;justify-content:center;font-size:26px;margin:0 auto 12px;">✅</div>
          <h2 style="font-size:18px;font-weight:800;color:#4ade80;margin-bottom:4px;">License Active</h2>
          <p style="font-size:13px;color:rgba(255,255,255,0.5);">Welcome, <b style="color:#fff;">${res.name}</b></p>
        </div>
        <div style="background:rgba(0,0,0,0.3);border-radius:14px;padding:16px;margin-bottom:16px;">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div style="text-align:center;">
              <div style="font-size:10px;color:rgba(255,255,255,0.4);text-transform:uppercase;letter-spacing:0.8px;margin-bottom:4px;">Expires On</div>
              <div style="font-size:12px;color:#a855f7;font-weight:600;">${new Date(res.expireAt).toLocaleDateString()}</div>
            </div>
            <div style="text-align:center;">
              <div style="font-size:10px;color:rgba(255,255,255,0.4);text-transform:uppercase;letter-spacing:0.8px;margin-bottom:4px;">Time Left</div>
              <div id="__qx_countdown__" style="font-size:13px;font-weight:800;color:#4ade80;">${getCountdown()}</div>
            </div>
          </div>
        </div>
        <button id="__qx_info_ok__" style="width:100%;padding:15px;border-radius:14px;border:none;background:linear-gradient(90deg,#22c55e,#16a34a);color:#fff;font-size:15px;font-weight:700;cursor:pointer;-webkit-appearance:none;">OK</button>
      </div>
    `;
    document.body.appendChild(overlay);

    const timer = setInterval(() => {
      const el = document.getElementById("__qx_countdown__");
      if (!el) {
        clearInterval(timer);
        return;
      }
      el.textContent = getCountdown();
    }, 1000);

    document.getElementById("__qx_info_ok__").addEventListener("click", () => {
      clearInterval(timer);
      overlay.remove();
    });
  }

  // --- Check license on start ---
  async function checkLicense() {
  return true;
}
  const TG_LINK = `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;"><a href="${(window.__HK_WA_CHANNEL__ || "#")}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;background:rgba(34,197,94,0.12);border:1px solid rgba(34,197,94,0.3);border-radius:10px;padding:10px 14px;color:#86efac;font-weight:700;text-decoration:none;font-size:12px;">Buy on WhatsApp</a><a href="${(window.__HK_TG_CHANNEL__ || "#")}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.3);border-radius:10px;padding:10px 14px;color:#38bdf8;font-weight:700;text-decoration:none;font-size:12px;">Buy on Telegram</a><a href="${(window.__HK_TG_CHANNEL__ || "#")}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;background:rgba(34,197,94,0.08);border:1px solid rgba(34,197,94,0.22);border-radius:10px;padding:10px 14px;color:#86efac;font-weight:700;text-decoration:none;font-size:12px;">Join for Free License</a></div>`;

  // --- Blocked popup ---
  function showBlockedPopup(type) {
  return;
    const existing = document.getElementById("__qx_blocked__");
    if (existing) existing.remove();
    const configs = {
      revoked: {
        icon: "🚫",
        iconBg: "rgba(239,68,68,0.15)",
        iconBorder: "rgba(239,68,68,0.3)",
        title: "License Key Revoked",
        titleColor: "#f87171",
        border: "rgba(239,68,68,0.2)",
        bg: "linear-gradient(160deg,#1a0505,#2d0f0f)",
        body: "Your license key has been removed by the admin.",
        cta: "To get a new key, contact us:",
      },
      expired: {
        icon: "⏰",
        iconBg: "rgba(250,204,21,0.15)",
        iconBorder: "rgba(250,204,21,0.3)",
        title: "Subscription Expired",
        titleColor: "#facc15",
        border: "rgba(250,204,21,0.2)",
        bg: "linear-gradient(160deg,#1a1500,#2d2200)",
        body: "Your subscription has ended. Renew to continue using HK CODER.",
        cta: "Contact us to renew:",
      },
      device: {
        icon: "⛔",
        iconBg: "rgba(251,146,60,0.15)",
        iconBorder: "rgba(251,146,60,0.3)",
        title: "Already Used on Another Device",
        titleColor: "#fb923c",
        border: "rgba(251,146,60,0.2)",
        bg: "linear-gradient(160deg,#1a0a00,#2d1800)",
        body: "This key is already activated on a different device. One key works on one device only.",
        cta: "Contact to buy a new key:",
      },
    };
    const c = configs[type] || configs.revoked;
    const overlay = document.createElement("div");
    overlay.id = "__qx_blocked__";
    overlay.style.cssText =
      "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:9999999;display:flex;align-items:flex-end;justify-content:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;backdrop-filter:blur(10px);";
    overlay.innerHTML = `<div style="width:100%;max-width:480px;background:${c.bg};border-radius:24px 24px 0 0;border:1px solid ${c.border};border-bottom:none;padding:28px 24px 44px;box-shadow:0 -20px 60px rgba(0,0,0,0.8);color:#fff;"><div style="width:40px;height:4px;background:rgba(255,255,255,0.15);border-radius:2px;margin:0 auto 24px;"></div><div style="text-align:center;"><div style="width:72px;height:72px;border-radius:50%;background:${c.iconBg};border:2px solid ${c.iconBorder};display:flex;align-items:center;justify-content:center;font-size:32px;margin:0 auto 16px;">${c.icon}</div><h2 style="font-size:18px;font-weight:800;color:${c.titleColor};margin-bottom:10px;line-height:1.3;">${c.title}</h2><p style="font-size:13px;color:rgba(255,255,255,0.55);line-height:1.7;margin-bottom:6px;">${c.body}</p><p style="font-size:12px;color:rgba(255,255,255,0.35);margin-bottom:14px;">${c.cta}</p><div style="display:flex;justify-content:center;">${TG_LINK}</div></div></div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.remove();
      }
    });
  }

  // --- Default CONFIG (popup se override hoga) ---
  let CONFIG = {
    lname: "HK CODER",
    iblafp: "50000",
    customPosition: "+100",
    flagCode: "flag-pk",
    positionHeaderName: "",
    positionHeaderFlag: "flag-pk",
    customDemoBalance: "10000",
    baseBalance: 500,
    greenLinePct: 0,
    removeBanner: false,
    tradeHistoryEdit: false,
    customDisplayBalance: null,
    customDemoDisplay: null,
    leaderboardAvatar: "",
    leaderboardCountry: "",
    lbStats: {
      count: "",
      profitable: "",
      profit: "",
      average: "",
      min: "",
      max: "",
    },
    brokerStats: {
      count: "",
      profitable: "",
      profit: "",
      average: "",
      turnover: "",
      hedged: "",
      min: "",
      max: "",
      maxProfit: "",
    },
  };
  try {
    const savedName = localStorage.getItem("qx_leaderboard_name") || localStorage.getItem("qx_lname");
    if (savedName && savedName.trim()) CONFIG.lname = savedName.trim();
    CONFIG.leaderboardAvatar = localStorage.getItem("qx_leaderboard_avatar") || "";
    CONFIG.leaderboardCountry = localStorage.getItem("qx_leaderboard_country") || "";
    const savedFlag = localStorage.getItem("qx_flag_code");
    if (savedFlag) {
      CONFIG.flagCode = savedFlag;
      CONFIG.positionHeaderFlag = savedFlag;
    }
    const savedBase = localStorage.getItem("qx_base_balance");
    if (savedBase !== null && !isNaN(parseFloat(savedBase))) CONFIG.baseBalance = parseFloat(savedBase);
    const savedGreenLine = localStorage.getItem("qx_green_line") || localStorage.getItem("qx_green_line_pct");
    if (savedGreenLine !== null && !isNaN(parseFloat(savedGreenLine))) {
      CONFIG.greenLinePct = parseFloat(savedGreenLine);
    }
    // Restore custom demo display balance from previous session
    const savedCustomDemo = localStorage.getItem("qx_custom_demo_display");
    if (savedCustomDemo) CONFIG.customDemoDisplay = savedCustomDemo;
    const savedCustomLive = localStorage.getItem("qx_custom_display_balance");
    if (savedCustomLive) CONFIG.customDisplayBalance = savedCustomLive;
    if (localStorage.getItem("qx_remove_banners") === "1") CONFIG.removeBanner = true;
    if (localStorage.getItem("qx_trade_history_edit") === "1") CONFIG.tradeHistoryEdit = true;
  } catch (e) {}
  try {
    const savedStats = JSON.parse(localStorage.getItem("qx_leaderboard_stats") || "null");
    if (savedStats && typeof savedStats === "object") Object.assign(CONFIG.lbStats, savedStats);
  } catch (e) {}
  try {
    const savedBrokerStats = JSON.parse(localStorage.getItem("qx_broker_analytics") || "null");
    if (savedBrokerStats && typeof savedBrokerStats === "object") Object.assign(CONFIG.brokerStats, savedBrokerStats);
  } catch (e) {}
  let __qxLeaderboardAvatarVersion = 1;

  // --- URL MAP ---
  const URL_MAP = [
    { demo: "market-qx.trade/en/demo-trade", live: "https://market-qx.trade/en/trade" },
    { demo: "qxbroker.com/en/demo-trade", live: "https://qxbroker.com/en/trade" },
    { demo: "qxbroker.com/demo", live: "https://qxbroker.com/en/trade" },
  ];

  // ============================================================
  // POPUP UI
  // ============================================================

  function showTransactionPanelUi() {
    applyPopupThemeStyles();
    const old = document.getElementById("__qx_transaction_ui__");
    if (old) old.remove();
    const pop = document.createElement("div");
    pop.id = "__qx_transaction_ui__";
    pop.style.cssText =
      'position:fixed;inset:0;z-index:10000000;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(10,14,18,.7);backdrop-filter:blur(8px);font-family:"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;';
    pop.innerHTML = `
      <div style="width:100%;max-width:390px;max-height:91vh;overflow-y:auto;background:linear-gradient(180deg,#181e24 0%,#101418 50%,#090c0f 100%);border:2px solid #2d3640;border-radius:22px;box-shadow:0 25px 70px rgba(0,0,0,.85),0 0 20px rgba(46,204,113,.15);color:#e6edf3;box-sizing:border-box;">
        <div style="position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:11px;padding:14px 15px;background:linear-gradient(180deg,#1e2630 0%,#151b22 100%);border-bottom:2px solid #28333e;">
          <div style="width:39px;height:39px;flex:0 0 auto;display:flex;align-items:center;justify-content:center;border:2px solid #15181d;border-radius:11px;background:#65e7ae;box-shadow:2px 2px 0 #15181d;font:900 11px 'Space Grotesk',sans-serif;"><img src="https://hk-coder.vercel.app/hk-logo.png" alt="HK CODER" style="width:100%;height:100%;object-fit:contain;display:block;border-radius:7px;"/></div>
          <div style="min-width:0;flex:1;"><div style="font-size:8px;color:#66706b;text-transform:uppercase;font-weight:900;letter-spacing:1px;">HK CODER · DEMO PREVIEW</div><div style="margin-top:2px;font:900 17px 'Space Grotesk',sans-serif;">Transaction Panel</div></div>
          <button id="__qx_transaction_close__" aria-label="Close" style="width:34px;height:34px;border:2px solid #15181d;border-radius:50%;background:linear-gradient(180deg,#2b333c 0%,#161b20 100%);border:2px solid #3d4956;color:#cbd5e1;box-shadow:inset 0 1px 0 rgba(255,255,255,.15);font-weight:900;cursor:pointer;">&#10005;</button>
        </div>
        <div style="padding:13px;">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;">
            <div><label style="display:block;margin-bottom:5px;font-size:9px;color:#66706b;text-transform:uppercase;font-weight:900;">Type</label><select style="width:100%;height:41px;padding:0 10px;border:1.5px solid #25292f;border-radius:11px;background:#fff;color:#15181d;font-weight:800;"><option>Deposit</option><option>Payout</option></select></div>
            <div><label style="display:block;margin-bottom:5px;font-size:9px;color:#66706b;text-transform:uppercase;font-weight:900;">Amount</label><input type="number" inputmode="decimal" placeholder="18.00" style="width:100%;height:41px;padding:0 10px;border:1.5px solid #25292f;border-radius:11px;background:#fff;color:#15181d;font-weight:800;box-sizing:border-box;"/></div>
          </div>
          <div style="margin-top:9px;"><label style="display:block;margin-bottom:5px;font-size:9px;color:#66706b;text-transform:uppercase;font-weight:900;">Payment Method</label><select style="width:100%;height:41px;padding:0 10px;border:1.5px solid #25292f;border-radius:11px;background:#fff;color:#15181d;font-weight:800;"><option>Easypaisa</option><option>JazzCash</option><option>USDT (TRC-20)</option><option>USDT (BEP-20)</option><option>Binance Pay</option></select></div>
          <div style="margin-top:9px;"><label style="display:block;margin-bottom:5px;font-size:9px;color:#66706b;text-transform:uppercase;font-weight:900;">Preview Status</label><select style="width:100%;height:41px;padding:0 10px;border:1.5px solid #25292f;border-radius:11px;background:#f0f8f4;color:#15181d;font-weight:800;"><option>Success</option><option>Processing</option><option>Failed</option><option>Waiting confirmation</option></select></div>
          <div style="display:grid;grid-template-columns:1.25fr .75fr;gap:9px;margin-top:9px;">
            <div><label style="display:block;margin-bottom:5px;font-size:9px;color:#66706b;text-transform:uppercase;font-weight:900;">Date</label><input type="date" style="width:100%;height:41px;padding:0 9px;border:1.5px solid #25292f;border-radius:11px;background:#fff;color:#15181d;font-weight:700;box-sizing:border-box;"/></div>
            <div><label style="display:block;margin-bottom:5px;font-size:9px;color:#66706b;text-transform:uppercase;font-weight:900;">Time</label><input type="time" style="width:100%;height:41px;padding:0 8px;border:1.5px solid #25292f;border-radius:11px;background:#fff;color:#15181d;font-weight:700;box-sizing:border-box;"/></div>
          </div>
          <div style="margin-top:11px;padding:10px;border:1.5px solid #a9d6bf;border-radius:12px;background:#effaf4;color:#496158;font-size:10px;font-weight:800;line-height:1.45;">Preview-only controls — no transaction record is generated or changed.</div>
          <button id="__qx_transaction_done__" style="width:100%;min-height:43px;margin-top:10px;border:2px solid #15181d;border-radius:12px;background:#65e7ae;color:#10251c;box-shadow:3px 3px 0 #15181d;font:900 12px 'Space Grotesk',sans-serif;text-transform:uppercase;cursor:pointer;">Done</button>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
            <a href="${(window.__HK_TG_CHANNEL__ || "#")}" target="_blank" rel="noreferrer" style="padding:10px 7px;border:1.5px solid #15181d;border-radius:10px;background:#cbe9ff;color:#15181d;box-shadow:2px 2px 0 #15181d;text-align:center;text-decoration:none;font-size:9px;font-weight:900;">Buy on Telegram</a>
            <a href="${(window.__HK_WA_CHANNEL__ || "#")}" target="_blank" rel="noreferrer" style="padding:10px 7px;border:1.5px solid #15181d;border-radius:10px;background:#bff5d8;color:#15181d;box-shadow:2px 2px 0 #15181d;text-align:center;text-decoration:none;font-size:9px;font-weight:900;">Buy on WhatsApp</a>
          </div>
        </div>
      </div>`;
    document.body.appendChild(pop);
    const close = () => {
      pop.remove();
    };
    document.getElementById("__qx_transaction_close__").addEventListener("click", close);
    document.getElementById("__qx_transaction_done__").addEventListener("click", close);
    pop.addEventListener("click", (e) => {
      if (e.target === pop) close();
    });
  }

  function getLeaderboardCountry() {
    if (CONFIG.leaderboardCountry.trim()) return CONFIG.leaderboardCountry.trim();
    const region = CONFIG.flagCode.replace(/^flag-/, "").toUpperCase();
    try {
      return new Intl.DisplayNames(["en"], { type: "region" }).of(region) || region;
    } catch (e) {
      return region;
    }
  }

  function readAnalyticsNumber(value) {
    const number = parseFloat(String(value || "").replace(/[^0-9.-]/g, ""));
    return Number.isFinite(number) ? number : 0;
  }

  function formatBrokerMoney(value) {
    const number = readAnalyticsNumber(value);
    const decimals = Math.abs(number % 1) > 0.0001 ? 2 : 0;
    return `${number.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: 2 })} $`;
  }

  function brokerWinTheme(pct) {
    const p = Math.max(0, Math.min(100, pct));
    if (p < 50) return { stroke: "var(--color-red, #e05d54)", bg: "#fdecea", text: "#a33226", border: "#e05d54" };
    if (p < 75) return { stroke: "var(--color-orange, #eb9b3f)", bg: "#fff4e3", text: "#8a5a12", border: "#eb9b3f" };
    return { stroke: "var(--color-green, #1fbf75)", bg: "#e7fff3", text: "#0c7447", border: "#15965d" };
  }

  function setBrokerProgress(item, value) {
    const number = readAnalyticsNumber(value);
    const bars = Array.from(item.querySelectorAll(".SWz7j .LwkHh > div, .HOsH5 .RsnIv > div"));
    if (!bars.length) return;
    const fill = number === 0 ? 0 : Math.min(100, Math.max(25, Math.abs(number)));
    const colorClass = number < 0 ? "red" : "green";
    bars.forEach((bar, index) => {
      const segmentFill = Math.max(0, Math.min(100, (fill - index * 25) * 4));
      if (bar.className !== colorClass) bar.className = colorClass;
      const width = `${segmentFill}%`;
      if (bar.style.width !== width) bar.style.width = width;
    });
  }

  function getRecordedTradesForActiveTab() {
    try {
      const all = JSON.parse(localStorage.getItem("hk_recorded_trades") || "[]");
      if (!Array.isArray(all) || !all.length) return [];
      const activeTab = (document.querySelector(".analytics__profile-tab.active")?.textContent || "Month").trim().toLowerCase();
      const now = new Date();
      const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      let minTs = 0;
      let maxTs = Infinity;
      if (activeTab === "today") minTs = startOfToday;
      else if (activeTab === "yesterday") { minTs = startOfToday - 86400000; maxTs = startOfToday; }
      else if (activeTab === "week") minTs = startOfToday - 7 * 86400000;
      else minTs = startOfToday - 30 * 86400000;
      return all.filter((t) => t && Number(t.ts) >= minTs && Number(t.ts) < maxTs);
    } catch (_) {
      return [];
    }
  }

  function updateAnalyticsChartsAndInstruments(trades, force) {
    const safeTrades = Array.isArray(trades) ? trades : [];
    const charts = [];
    const seenCharts = new Set();
    const pushChart = (c) => {
      if (c && Array.isArray(c.series) && c.series[0] && typeof c.series[0].setData === "function" && !seenCharts.has(c)) {
        seenCharts.add(c);
        charts.push(c);
      }
    };
    try {
      if (window.Highcharts && Array.isArray(window.Highcharts.charts)) {
        window.Highcharts.charts.forEach(pushChart);
      }
    } catch (_) {}
    if (!charts.length) {
      try {
        document.querySelectorAll(".highcharts-container").forEach((el) => {
          const candidates = [el.parentElement, el].filter(Boolean);
          for (let ci = 0; ci < candidates.length; ci++) {
            const cur = candidates[ci];
            const fk = Object.keys(cur).find(
              (k) => k.startsWith("__reactFiber$") || k.startsWith("__reactInternalInstance$")
            );
            if (!fk) continue;
            let f = cur[fk];
            for (let d = 0; d < 10 && f; d++) {
              const sn = f.stateNode;
              if (sn && sn.chart) pushChart(sn.chart);
              let h = f.memoizedState;
              for (let hi = 0; hi < 25 && h; hi++) {
                const ms = h.memoizedState;
                if (ms && typeof ms === "object") {
                  if (ms.current) pushChart(ms.current);
                  else pushChart(ms);
                }
                h = h.next;
              }
              f = f.return;
            }
          }
        });
      } catch (_) {}
    }
    const pnlBlock = document.querySelector(".analytics__instruments__block");
    const distBlock = document.querySelector(".analytics__distribution-instrument-header__block");
    const hasChartTargets = charts.length > 0 || Boolean(pnlBlock || distBlock);
    if (!hasChartTargets) return;

    const activeTab = (document.querySelector(".analytics__profile-tab.active")?.textContent || "Month").trim().toLowerCase();
    const chartKey = charts
      .map((c) => `${c?.renderTo?.id || c?.container?.id || ""}:${c?.series?.[0]?.type || ""}:${c?.series?.[0]?.data?.length || 0}`)
      .join(",");
    const sig =
      chartKey +
      "|" +
      activeTab +
      "|" +
      JSON.stringify(
        safeTrades.map((t) => [t.id || "", Number(t.profit) || 0, Number(t.amount) || 0, t.isWin ? 1 : 0, t.asset || "", Math.floor((Number(t.ts) || 0) / 86400000)])
      );
    if (!force && sig === updateAnalyticsChartsAndInstruments.__lastSig) return;
    updateAnalyticsChartsAndInstruments.__lastSig = sig;

    const byAsset = new Map();
    safeTrades.forEach((t) => {
      const key = t.asset || "UNKNOWN";
      const cur = byAsset.get(key) || { asset: key, profit: 0, count: 0 };
      cur.profit += Number(t.profit) || 0;
      cur.count += 1;
      byAsset.set(key, cur);
    });
    const assets = Array.from(byAsset.values()).sort((a, b) => b.count - a.count).slice(0, 5);
    const totalCount = safeTrades.length;

    try {
      const pieChart = charts.find((c) => c?.series?.[0]?.type === "pie") || null;
      const lineCharts = charts.filter((c) => c !== pieChart);
      let profitChart = null;
      let pctChart = null;
      const pctCandidate = lineCharts.find(
        (c) => c?.yAxis?.[0]?.options?.max === 100 || c?.yAxis?.[0]?.max === 100
      );
      if (pctCandidate) {
        pctChart = pctCandidate;
        profitChart = lineCharts.find((c) => c !== pctCandidate) || null;
      } else if (lineCharts.length >= 3) {
        profitChart = lineCharts[1];
        pctChart = lineCharts[2];
      } else if (lineCharts.length === 2) {
        profitChart = lineCharts[0];
        pctChart = lineCharts[1];
      } else if (lineCharts.length === 1) {
        profitChart = lineCharts[0];
      }

      if (pieChart && pieChart.series && pieChart.series[0]) {
        const palette = ["#0FAF59", "#FD605B", "#FF8A00", "#3B82F6", "#A855F7"];
        const pieData = assets.map((a, i) => ({
          name: a.asset,
          y: totalCount > 0 ? Math.max(1, Math.round((a.count / totalCount) * 100)) : 0,
          color: palette[i % palette.length],
        }));
        pieChart.series[0].setData(pieData, true, false, false);
      }

      const toUtcDayKey = (ts) => {
        try { return new Date(Number(ts) || Date.now()).toISOString().slice(0, 10); }
        catch (_) { return ""; }
      };
      const toLocalDayKey = (ts) => {
        const d = new Date(Number(ts) || Date.now());
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      };
      const applyLineChart = (chart, valueFn, isProfitChart) => {
        const s0 = chart && chart.series && chart.series[0];
        if (!s0) return;
        const rawPts = Array.isArray(s0.data) && s0.data.length ? s0.data : (Array.isArray(s0.options?.data) ? s0.options.data : []);
        const xs = rawPts
          .map((pt) => (Array.isArray(pt) ? pt[0] : (pt && typeof pt.x === "number" ? pt.x : NaN)))
          .filter((x) => Number.isFinite(x) && x > 1e12);
        const isDatetime = xs.length > 0 || (chart.xAxis && chart.xAxis[0] && chart.xAxis[0].options && chart.xAxis[0].options.type === "datetime");

        if (isProfitChart && chart.yAxis && chart.yAxis[0] && typeof chart.yAxis[0].setExtremes === "function") {
          try { chart.yAxis[0].setExtremes(null, null, false); } catch (_) {}
        }

        if (!safeTrades.length) {
          if (isDatetime && xs.length) {
            s0.setData(xs.map((x) => [x, 0]), true, false, false);
          } else {
            const len = rawPts.length || 30;
            s0.setData(new Array(len).fill(0), true, false, false);
          }
          return;
        }

        if (isDatetime && xs.length) {
          const validKeys = new Set(xs.map(toUtcDayKey));
          const minX = xs[0];
          const maxX = xs[xs.length - 1];
          const byDay = new Map();
          safeTrades.forEach((t) => {
            const ts = Number(t.ts) || Date.now();
            let key = toUtcDayKey(ts);
            if (!validKeys.has(key)) {
              const lk = toLocalDayKey(ts);
              if (validKeys.has(lk)) key = lk;
              else key = ts >= maxX ? toUtcDayKey(maxX) : (ts <= minX ? toUtcDayKey(minX) : toUtcDayKey(maxX));
            }
            const cur = byDay.get(key) || { profit: 0, count: 0, wins: 0 };
            cur.profit += Number(t.profit) || 0;
            cur.count += 1;
            if (t.isWin) cur.wins += 1;
            byDay.set(key, cur);
          });
          const pts = xs.map((x) => {
            const bucket = byDay.get(toUtcDayKey(x));
            return [x, bucket ? valueFn(bucket) : 0];
          });
          s0.setData(pts, true, false, false);
        } else {
          const byDay = new Map();
          safeTrades.forEach((t) => {
            const key = toLocalDayKey(t.ts);
            const cur = byDay.get(key) || { profit: 0, count: 0, wins: 0 };
            cur.profit += Number(t.profit) || 0;
            cur.count += 1;
            if (t.isWin) cur.wins += 1;
            byDay.set(key, cur);
          });
          const days = Array.from(byDay.entries()).sort((a, b) => a[0].localeCompare(b[0])).map((e) => e[1]);
          const len = rawPts.length || 30;
          const pts = Array.from({ length: len }, (_, i) =>
            i >= len - days.length ? valueFn(days[i - (len - days.length)]) : 0,
          );
          s0.setData(pts, true, false, false);
        }
      };

      if (profitChart) applyLineChart(profitChart, (d) => Number(d.profit.toFixed(2)), true);
      if (pctChart) applyLineChart(pctChart, (d) => (d.count > 0 ? Math.round((d.wins / d.count) * 100) : 0), false);
    } catch (_) {}
    try {
      if (!safeTrades.length) {
        if (pnlBlock) pnlBlock.innerHTML = "";
        if (distBlock) distBlock.innerHTML = "";
        return;
      }
      if (pnlBlock && assets.length) {
        pnlBlock.innerHTML = assets
          .map((a) => {
            const safeAsset = String(a.asset || "").replace(/</g, "&lt;");
            return `<div style="display:flex;justify-content:space-between;padding:6px 10px;font-size:12px;border-bottom:1px solid rgba(255,255,255,0.06);"><span>${safeAsset}</span><b style="color:${a.profit >= 0 ? "#0faf59" : "#ef4444"};">${a.profit >= 0 ? "+" : ""}${a.profit.toFixed(2)} $</b></div>`;
          })
          .join("");
      }
      if (distBlock && assets.length) {
        distBlock.innerHTML = assets
          .map((a) => {
            const safeAsset = String(a.asset || "").replace(/</g, "&lt;");
            const pct = Math.round((a.count / totalCount) * 100);
            return `<div style="display:flex;justify-content:space-between;padding:6px 10px;font-size:12px;border-bottom:1px solid rgba(255,255,255,0.06);"><span>${safeAsset}</span><b>${pct}% (${a.count})</b></div>`;
          })
          .join("");
      }
    } catch (_) {}
  }

  function fixBrokerAnalytics() {
    const stats = Object.assign({}, CONFIG.brokerStats);
    const recorded = getRecordedTradesForActiveTab();
    if (recorded.length > 0) {
      const recCount = recorded.length;
      const recWins = recorded.filter((t) => t.isWin).length;
      const recProfit = recorded.reduce((acc, t) => acc + (Number(t.profit) || 0), 0);
      const recTurnover = recorded.reduce((acc, t) => acc + (Number(t.amount) || 0), 0);
      const recMin = Math.min(...recorded.map((t) => Number(t.amount) || 0));
      const recMax = Math.max(...recorded.map((t) => Number(t.amount) || 0));
      const recMaxProfit = Math.max(0, ...recorded.map((t) => Number(t.profit) || 0));
      if (!stats.count) stats.count = String(recCount);
      if (!stats.profitable) stats.profitable = String(recWins);
      if (!stats.profit) stats.profit = recProfit.toFixed(2);
      if (!stats.average) stats.average = (recProfit / recCount).toFixed(2);
      if (!stats.turnover) stats.turnover = recTurnover.toFixed(2);
      if (!stats.min) stats.min = recMin.toFixed(2);
      if (!stats.max) stats.max = recMax.toFixed(2);
      if (!stats.maxProfit) stats.maxProfit = recMaxProfit.toFixed(2);
      updateAnalyticsChartsAndInstruments(recorded);
    } else if (localStorage.getItem("hk_recorded_trades") !== null) {
      updateAnalyticsChartsAndInstruments([]);
    }
    const count = Math.max(0, Math.round(readAnalyticsNumber(stats.count)));
    const profitable = Math.max(0, Math.min(count, Math.round(readAnalyticsNumber(stats.profitable))));
    const winPct = count > 0 ? Math.min(100, Math.max(0, (profitable / count) * 100)) : 0;
    document.querySelectorAll(".analytics__profile-statistics").forEach((root) => {
      root.querySelectorAll(".analytics__profile-statistics__item").forEach((item) => {
        const label = (item.querySelector(".analytics__profile-statistics__item-label")?.textContent || "")
          .trim()
          .toLowerCase();
        if (label === "trades count" && stats.count !== "") {
          const cont = item.querySelector(".analytics__profile-statistics__item-cont");
          if (cont) cont.dataset.pct = String(count);
          const bar = item.querySelector("#trades-bar");
          if (bar) {
            bar.style.strokeDashoffset = "0";
            bar.style.stroke = "var(--color-green)";
          }
          return;
        }
        if (label === "profitable trades" && (stats.count !== "" || stats.profitable !== "")) {
          const cont = item.querySelector(".analytics__profile-statistics__item-win-cont");
          if (cont) {
            cont.dataset.pct = String(profitable);
            cont.dataset.value = String(Math.round(winPct));
          }
          const bar = item.querySelector("#win-trades-bar");
          if (bar) {
            bar.style.strokeDashoffset = String(150.79 * (1 - winPct / 100));
            const winColor = brokerWinTheme(winPct).stroke;
            if (bar.style.stroke !== winColor) bar.style.stroke = winColor;
          }
          return;
        }
        const keyByLabel = {
          "trades profit": "profit",
          "average profit": "average",
          "net turnover": "turnover",
          "hedged trades": "hedged",
          "min trade amount": "min",
          "max trade amount": "max",
          "max trade profit": "maxProfit",
        };
        const key = keyByLabel[label];
        if (!key || stats[key] === "") return;
        const money = item.querySelector(".analytics__profile-statistics__item-money");
        const next = formatBrokerMoney(stats[key]);
        if (money && money.textContent !== next) money.textContent = next;
        setBrokerProgress(item, stats[key]);
      });
    });
  }

  function showLeaderboardAnalyticsPanel() {
    applyPopupThemeStyles();
    document.getElementById("__qx_lb_panel__")?.remove();
    const pop = document.createElement("div");
    pop.id = "__qx_lb_panel__";
    pop.style.cssText =
      'position:fixed;inset:0;z-index:1000001;display:flex;align-items:flex-end;justify-content:center;padding:10px;background:rgba(10,14,18,.7);backdrop-filter:blur(8px);font-family:"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;';
    pop.innerHTML = `
      <div style="width:100%;max-width:390px;max-height:88vh;overflow-y:auto;background:linear-gradient(180deg,#181e24 0%,#101418 50%,#090c0f 100%);border:2px solid #2d3640;border-radius:20px;box-shadow:0 25px 70px rgba(0,0,0,.85),0 0 20px rgba(46,204,113,.15);color:#e6edf3;box-sizing:border-box;">
        <div style="position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:12px 13px;background:linear-gradient(180deg,#1e2630 0%,#151b22 100%);border-bottom:2px solid #28333e;">
          <div style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;border:2px solid #15181d;border-radius:10px;background:#65e7ae;box-shadow:2px 2px 0 #15181d;font:900 10px 'Space Grotesk',sans-serif;"><img src="https://hk-coder.vercel.app/hk-logo.png" alt="HK CODER" style="width:100%;height:100%;object-fit:contain;display:block;border-radius:7px;"/></div>
          <div style="min-width:0;flex:1;"><div style="font-size:8px;color:#66706b;text-transform:uppercase;font-weight:900;">HK CODER · PROFILE</div><div style="font:900 15px 'Space Grotesk',sans-serif;margin-top:2px;">Leaderboard Analytics</div></div>
          <button id="__qx_lb_close__" aria-label="Close" style="width:34px;height:34px;border:2px solid #15181d;border-radius:50%;background:linear-gradient(180deg,#2b333c 0%,#161b20 100%);border:2px solid #3d4956;color:#cbd5e1;box-shadow:inset 0 1px 0 rgba(255,255,255,.15);font-weight:900;cursor:pointer;">&#10005;</button>
        </div>
        <div style="padding:12px;">
          <div style="display:flex;align-items:center;gap:10px;padding:10px;border:1.5px solid #252f3a;border-radius:13px;background:#0c1014;box-shadow:inset 0 1px 3px rgba(0,0,0,.5);">
            <div id="__qx_lb_avatar_preview__" style="width:46px;height:46px;flex:0 0 46px;display:flex;align-items:center;justify-content:center;overflow:hidden;border:2px solid #252f3a;border-radius:13px;background:#151b22;color:#94a3b8;font:900 9px 'Space Grotesk',sans-serif;">LOGO</div>
            <div style="display:grid;grid-template-columns:1fr auto;gap:7px;flex:1;min-width:0;">
              <button id="__qx_lb_avatar_pick__" style="min-height:39px;padding:8px;border:1.5px solid #33404d;border-radius:10px;background:linear-gradient(180deg,#2b333c 0%,#182028 100%);color:#cbd5e1;font-weight:900;cursor:pointer;">Upload Logo</button>
              <button id="__qx_lb_avatar_remove__" aria-label="Remove logo" style="width:39px;min-height:39px;border:1.5px solid #15181d;border-radius:10px;background:linear-gradient(180deg,#2b333c 0%,#161b20 100%);border:2px solid #3d4956;color:#cbd5e1;box-shadow:inset 0 1px 0 rgba(255,255,255,.15);font-weight:900;cursor:pointer;">&#10005;</button>
            </div>
          </div>
          <input id="__qx_lb_avatar_input__" type="file" accept="image/png,image/jpeg,image/webp,image/gif" style="display:none!important;"/>
          <label style="display:block;margin:11px 0 5px;color:#66706b;font-size:9px;font-weight:900;text-transform:uppercase;">Leaderboard Name</label>
          <input id="__qx_lb_name__" type="text" autocomplete="off" placeholder="e.g. ${CONFIG.lname}" style="width:100%;height:40px;padding:0 10px;border:1.5px solid #252f3a;border-radius:11px;background:#090d10;color:#fff;font-weight:800;box-sizing:border-box;outline:none;box-shadow:inset 0 2px 4px rgba(0,0,0,.6);"/>
          <label style="display:block;margin:11px 0 5px;color:#66706b;font-size:9px;font-weight:900;text-transform:uppercase;">Country name</label>
          <input id="__qx_lb_country__" type="text" autocomplete="off" placeholder="Auto: ${getLeaderboardCountry()}" style="width:100%;height:40px;padding:0 10px;border:1.5px solid #252f3a;border-radius:11px;background:#090d10;color:#fff;font-weight:800;box-sizing:border-box;outline:none;box-shadow:inset 0 2px 4px rgba(0,0,0,.6);"/>
          <div style="margin-top:5px;color:#7e8782;font-size:9px;font-weight:700;line-height:1.4;">Leave blank to use the selected Market Region automatically.</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:11px;">
            ${[
              ["count", "Trades count", "534"],
              ["profitable", "Profitable trades", "276"],
              ["profit", "Trades profit", "13492.74"],
              ["average", "Average profit", "25.27"],
              ["min", "Min trade amount", "60"],
              ["max", "Max trade amount", "783.36"],
            ]
              .map(
                ([key, label, example]) =>
                  `<div><label style="display:block;margin:0 0 4px;color:#66706b;font-size:8px;font-weight:900;text-transform:uppercase;">${label}</label><input id="__qx_lb_${key}__" type="text" inputmode="decimal" placeholder="e.g. ${example}" style="width:100%;height:39px;padding:0 9px;border:1.5px solid #252f3a;border-radius:10px;background:#090d10;color:#fff;font-weight:800;box-sizing:border-box;outline:none;box-shadow:inset 0 2px 4px rgba(0,0,0,.6);"/></div>`,
              )
              .join("")}
          </div>
          <button id="__qx_lb_done__" style="width:100%;min-height:41px;margin-top:13px;border:2px solid #15181d;border-radius:11px;background:linear-gradient(180deg,#65e7ae 0%,#2ecc71 45%,#188d4e 100%);color:#071910;box-shadow:0 4px 15px rgba(46,204,113,.4);font:900 11px 'Space Grotesk',sans-serif;text-transform:uppercase;cursor:pointer;">Done</button>
        </div>
      </div>`;
    document.body.appendChild(pop);
    const preview = document.getElementById("__qx_lb_avatar_preview__");
    const renderPreview = () => {
      preview.replaceChildren();
      if (!CONFIG.leaderboardAvatar) {
        preview.textContent = "LOGO";
        return;
      }
      const img = document.createElement("img");
      img.src = CONFIG.leaderboardAvatar;
      img.alt = "Leaderboard logo preview";
      img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";
      preview.appendChild(img);
    };
    renderPreview();
    const lbNameInput = document.getElementById("__qx_lb_name__");
    if (lbNameInput) {
      lbNameInput.value = CONFIG.lname;
      lbNameInput.addEventListener("input", () => {
        const v = lbNameInput.value.trim();
        if (v) {
          CONFIG.lname = v;
          try {
            localStorage.setItem("qx_leaderboard_name", v);
            localStorage.setItem("qx_lname", v);
          } catch (e) {}
          const mainName = document.getElementById("__qx_name__");
          if (mainName) mainName.value = v;
          try { fixLeaderboard(); } catch (e) {}
          try { fixLeaderboardTooltip(); } catch (e) {}
        }
      });
    }
    const country = document.getElementById("__qx_lb_country__");
    country.value = CONFIG.leaderboardCountry;
    country.addEventListener("input", () => {
      CONFIG.leaderboardCountry = country.value;
      try {
        if (CONFIG.leaderboardCountry.trim()) localStorage.setItem("qx_leaderboard_country", CONFIG.leaderboardCountry);
        else localStorage.removeItem("qx_leaderboard_country");
      } catch (e) {}
      fixLeaderboardTooltip();
    });
    ["count", "profitable", "profit", "average", "min", "max"].forEach((key) => {
      const input = document.getElementById(`__qx_lb_${key}__`);
      input.value = CONFIG.lbStats[key] || "";
      input.addEventListener("input", () => {
        CONFIG.lbStats[key] = input.value.trim();
        try {
          localStorage.setItem("qx_leaderboard_stats", JSON.stringify(CONFIG.lbStats));
        } catch (e) {}
        fixLeaderboardTooltip();
      });
    });
    const fileInput = document.getElementById("__qx_lb_avatar_input__");
    document.getElementById("__qx_lb_avatar_pick__").addEventListener("click", () => {
      fileInput.click();
    });
    fileInput.addEventListener("change", () => {
      const file = fileInput.files?.[0];
      if (!file || !file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        const source = new Image();
        source.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = 192;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;
          const crop = Math.min(source.naturalWidth, source.naturalHeight);
          ctx.drawImage(source, (source.naturalWidth - crop) / 2, (source.naturalHeight - crop) / 2, crop, crop, 0, 0, 192, 192);
          CONFIG.leaderboardAvatar = canvas.toDataURL("image/webp", 0.86);
          __qxLeaderboardAvatarVersion += 1;
          try {
            localStorage.setItem("qx_leaderboard_avatar", CONFIG.leaderboardAvatar);
          } catch (e) {}
          renderPreview();
          fixLeaderboard();
          fixLeaderboardTooltip();
        };
        source.src = String(reader.result || "");
      };
      reader.readAsDataURL(file);
      fileInput.value = "";
    });
    document.getElementById("__qx_lb_avatar_remove__").addEventListener("click", () => {
      CONFIG.leaderboardAvatar = "";
      __qxLeaderboardAvatarVersion += 1;
      try {
        localStorage.removeItem("qx_leaderboard_avatar");
      } catch (e) {}
      renderPreview();
      fixLeaderboard();
      fixLeaderboardTooltip();
    });
    const close = () => {
      pop.remove();
    };
    const done = () => {
      // Done dabate hi sab jagah foran apply — position ka intezaar nahi:
      // sidebar .JPftH summary name, ranked row, hover card sab refresh.
      try { fixLeaderboard(); } catch (e) {}
      try { fixLeaderboardTooltip(); } catch (e) {}
      pop.remove();
    };
    document.getElementById("__qx_lb_close__").addEventListener("click", close);
    document.getElementById("__qx_lb_done__").addEventListener("click", done);
    pop.addEventListener("click", (e) => {
      if (e.target === pop) close();
    });
  }

  function showBrokerAnalyticsPanel() {
    applyPopupThemeStyles();
    document.getElementById("__qx_ba_panel__")?.remove();
    const pop = document.createElement("div");
    pop.id = "__qx_ba_panel__";
    pop.style.cssText =
      'position:fixed;inset:0;z-index:1000001;display:flex;align-items:flex-end;justify-content:center;padding:10px;background:rgba(10,14,18,.7);backdrop-filter:blur(8px);font-family:"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;';
    pop.innerHTML = `
      <div style="width:100%;max-width:390px;max-height:88vh;overflow-y:auto;background:linear-gradient(180deg,#181e24 0%,#101418 50%,#090c0f 100%);border:2px solid #2d3640;border-radius:20px;box-shadow:0 25px 70px rgba(0,0,0,.85),0 0 20px rgba(46,204,113,.15);color:#e6edf3;box-sizing:border-box;">
        <div style="position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:12px 13px;background:linear-gradient(180deg,#1e2630 0%,#151b22 100%);border-bottom:2px solid #28333e;">
          <div style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;border:2px solid #15181d;border-radius:10px;background:#65e7ae;box-shadow:2px 2px 0 #15181d;font:900 10px 'Space Grotesk',sans-serif;"><img src="https://hk-coder.vercel.app/hk-logo.png" alt="HK CODER" style="width:100%;height:100%;object-fit:contain;display:block;border-radius:7px;"/></div>
          <div style="min-width:0;flex:1;"><div style="font-size:8px;color:#66706b;text-transform:uppercase;font-weight:900;">HK CODER · BROKER</div><div style="font:900 15px 'Space Grotesk',sans-serif;margin-top:2px;">Broker Analytics</div></div>
          <button id="__qx_ba_close__" aria-label="Close" style="width:34px;height:34px;border:2px solid #15181d;border-radius:50%;background:linear-gradient(180deg,#2b333c 0%,#161b20 100%);border:2px solid #3d4956;color:#cbd5e1;box-shadow:inset 0 1px 0 rgba(255,255,255,.15);font-weight:900;cursor:pointer;">&#10005;</button>
        </div>
        <div style="padding:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;border:1.5px solid #252f3a;border-radius:12px;background:#0c1014;box-shadow:inset 0 1px 3px rgba(0,0,0,.5);color:#fff;">
            <strong style="font:900 12px 'Space Grotesk',sans-serif;">Profitable trades</strong>
            <span id="__qx_broker_pct__" style="padding:4px 7px;border:1px solid #15965d;border-radius:8px;background:#e7fff3;color:#0c7447;font-size:9px;font-weight:900;transition:background .15s,color .15s,border-color .15s;">0% profitable</span>
          </div>
          <div style="margin-top:5px;color:#7e8782;font-size:9px;font-weight:700;line-height:1.4;">Percentage ke hisaab se color: neeche red, beech orange, upar green.</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
            ${[
              ["count", "Trades count", "364"],
              ["profitable", "Profitable trades", "189"],
              ["profit", "Trades profit", "12800"],
              ["average", "Average profit", "35.16"],
              ["turnover", "Net turnover", "18450"],
              ["hedged", "Hedged trades", "8"],
              ["min", "Min trade amount", "1"],
              ["max", "Max trade amount", "850"],
              ["maxProfit", "Max trade profit", "782.50"],
            ]
              .map(
                ([key, label, example]) =>
                  `<div><label style="display:block;margin:0 0 4px;color:#66706b;font-size:8px;font-weight:900;text-transform:uppercase;">${label}</label><input id="__qx_broker_${key}__" type="text" inputmode="decimal" placeholder="e.g. ${example}" style="width:100%;height:39px;padding:0 9px;border:1.5px solid #252f3a;border-radius:10px;background:#090d10;color:#fff;font-weight:800;box-sizing:border-box;outline:none;box-shadow:inset 0 2px 4px rgba(0,0,0,.6);"/></div>`,
              )
              .join("")}
          </div>
          <button id="__qx_ba_done__" style="width:100%;min-height:41px;margin-top:12px;border:2px solid #15181d;border-radius:11px;background:linear-gradient(180deg,#65e7ae 0%,#2ecc71 45%,#188d4e 100%);color:#071910;box-shadow:0 4px 15px rgba(46,204,113,.4);font:900 11px 'Space Grotesk',sans-serif;text-transform:uppercase;cursor:pointer;">Done</button>
        </div>
      </div>`;
    document.body.appendChild(pop);
    const updateBrokerPercentage = () => {
      const count = Math.max(0, readAnalyticsNumber(CONFIG.brokerStats.count));
      const profitable = Math.max(0, Math.min(count, readAnalyticsNumber(CONFIG.brokerStats.profitable)));
      const percentage = count > 0 ? Math.round((profitable / count) * 100) : 0;
      const badge = document.getElementById("__qx_broker_pct__");
      if (badge) {
        const theme = brokerWinTheme(percentage);
        badge.textContent = `${percentage}% profitable`;
        if (badge.style.borderColor !== theme.border) badge.style.borderColor = theme.border;
        if (badge.style.background !== theme.bg) badge.style.background = theme.bg;
        if (badge.style.color !== theme.text) badge.style.color = theme.text;
      }
    };
    ["count", "profitable", "profit", "average", "turnover", "hedged", "min", "max", "maxProfit"].forEach(
      (key) => {
        const input = document.getElementById(`__qx_broker_${key}__`);
        input.value = CONFIG.brokerStats[key] || "";
        input.addEventListener("input", () => {
          CONFIG.brokerStats[key] = input.value.trim();
          try {
            localStorage.setItem("qx_broker_analytics", JSON.stringify(CONFIG.brokerStats));
          } catch (e) {}
          updateBrokerPercentage();
          fixBrokerAnalytics();
        });
      },
    );
    updateBrokerPercentage();
    fixBrokerAnalytics();
    const close = () => {
      pop.remove();
    };
    document.getElementById("__qx_ba_close__").addEventListener("click", close);
    document.getElementById("__qx_ba_done__").addEventListener("click", close);
    pop.addEventListener("click", (e) => {
      if (e.target === pop) close();
    });
  }

  function showPopup() {
    applyPopupThemeStyles();
    const existing = document.getElementById("__qx_popup__");
    if (existing) existing.remove();
    if (!document.getElementById("__qx_ui_css__")) {
      const st = document.createElement("style");
      st.id = "__qx_ui_css__";
      st.textContent = `
        @keyframes __qxUp{from{transform:translateY(18px) scale(.97);opacity:0}to{transform:none;opacity:1}}
        @keyframes __qxPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.15)}}
        #__qx_popup__ *{box-sizing:border-box;letter-spacing:0;font-family:"DM Sans",ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}
        #__qx_popup__ .__qx_sheet{position:relative;width:calc(100% - 20px)!important;max-width:410px!important;margin:10px!important;border-radius:24px!important;border:2px solid #2d3640!important;background:linear-gradient(180deg,#181e24 0%,#101418 50%,#090c0f 100%)!important;box-shadow:0 25px 70px rgba(0,0,0,.85),inset 0 1px 0 rgba(255,255,255,.12),0 0 25px rgba(46,204,113,.15)!important;overflow:hidden!important;color:#e6edf3!important;}
        #__qx_popup__ .__qx_scroll{max-height:min(91vh,760px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#2a3644 transparent;}
        #__qx_popup__ .__qx_header{position:sticky;top:0;z-index:4;padding:16px 18px 14px;background:linear-gradient(180deg,#1e2630 0%,#151b22 100%);border-bottom:2px solid #28333e;backdrop-filter:blur(12px);}
        #__qx_popup__ .__qx_brand{width:42px;height:42px;border:2px solid #2ecc71;border-radius:50%;background:radial-gradient(circle,#28323c 0%,#11161a 100%);color:#65e7ae;display:flex;align-items:center;justify-content:center;font:900 15px "Space Grotesk",sans-serif;box-shadow:0 0 14px rgba(46,204,113,.4),inset 0 1px 1px rgba(255,255,255,.3);flex-shrink:0;}
        #__qx_popup__ .__qx_kicker{display:flex;align-items:center;gap:5px;font-size:10px;color:#8595a5;text-transform:uppercase;font-weight:800;letter-spacing:1.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
        #__qx_popup__ .__qx_title{font:800 18px/1.1 "Space Grotesk",sans-serif;color:#ffffff;margin:2px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
        #__qx_popup__ .__qx_status_wrap{display:flex;flex-direction:column;align-items:flex-end;gap:3px;flex-shrink:0;}
        #__qx_popup__ .__qx_status{display:flex;align-items:center;gap:6px;border:1.5px solid #1c5234;border-radius:999px;background:#0f2016;padding:5px 9px;color:#65e7ae;font-size:10px;font-weight:800;text-transform:uppercase;box-shadow:0 0 10px rgba(46,204,113,.2);white-space:nowrap;}
        #__qx_popup__ .__qx_status i{display:block;width:6px;height:6px;border-radius:50%;background:#2ecc71;box-shadow:0 0 8px #2ecc71;animation:__qxPulse 1.8s ease-in-out infinite;}
        #__qx_popup__ .__qx_expiry{font:800 9px/1 ui-monospace,SFMono-Regular,Menlo,monospace!important;color:#65e7ae;font-variant-numeric:tabular-nums;white-space:nowrap;padding-right:2px;}
        #__qx_popup__ .__qx_expiry.is-warning{color:#fbbf24!important;}
        #__qx_popup__ .__qx_expiry.is-expired{color:#f87171!important;}
        #__qx_popup__ .__qx_body{padding:16px 17px 19px;}
        #__qx_popup__ .__qx_section{margin:0 0 13px;padding:14px;border:1.5px solid #232c36;background:linear-gradient(180deg,#141a20 0%,#0d1216 100%);border-radius:16px;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 4px 12px rgba(0,0,0,.4);}
        #__qx_popup__ .__qx_section_head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;}
        #__qx_popup__ .__qx_section_head span:first-child{font:800 11px "Space Grotesk",sans-serif;color:#94a3b8;text-transform:uppercase;letter-spacing:.8px;display:flex;align-items:center;gap:6px;}
        #__qx_popup__ .__qx_section_head span:last-child{font:700 10px "Space Grotesk",sans-serif;color:#556677;}
        #__qx_popup__ label{font-size:10px!important;color:#788898!important;display:flex!important;align-items:center!important;gap:5px!important;margin:0 0 6px!important;text-transform:uppercase!important;font-weight:800!important;letter-spacing:.65px!important;}
        #__qx_popup__ input,#__qx_popup__ select{height:46px!important;padding:0 14px!important;border-radius:12px!important;border:1.5px solid #252f3a!important;background:#090d10!important;color:#ffffff!important;font-size:13px!important;font-weight:700!important;box-shadow:inset 0 2px 4px rgba(0,0,0,.6)!important;transition:border-color .14s,box-shadow .14s!important;}
        #__qx_popup__ input:focus,#__qx_popup__ select:focus{border-color:#2ecc71!important;box-shadow:0 0 12px rgba(46,204,113,.4),inset 0 2px 4px rgba(0,0,0,.6)!important;outline:none!important;}
        #__qx_popup__ button{width:100%!important;box-sizing:border-box!important;min-height:44px;border-radius:12px!important;cursor:pointer!important;outline:none!important;transition:transform .1s ease,box-shadow .15s ease,filter .14s ease,border-color .14s ease!important;letter-spacing:0;-webkit-appearance:none!important;appearance:none!important;touch-action:manipulation;}
        #__qx_popup__ button:active{transform:translateY(1px)!important;}
        #__qx_popup__ #__qx_close__{width:34px!important;height:34px!important;min-height:34px!important;border:2px solid #3d4956!important;border-radius:50%!important;background:linear-gradient(180deg,#2b333c 0%,#161b20 100%)!important;color:#cbd5e1!important;font-size:13px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 3px 6px rgba(0,0,0,.5)!important;display:flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;flex-shrink:0!important;}
        #__qx_popup__ #__qx_close__:hover{filter:brightness(1.15)!important;}
        #__qx_popup__ #__qx_fullscreen__{width:100%!important;min-height:46px!important;height:46px!important;margin:0 0 10px 0!important;background:linear-gradient(180deg,#252e37 0%,#182028 50%,#11161c 100%)!important;color:#f1f5f9!important;border:1.5px solid #3b4958!important;border-radius:14px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 4px 12px rgba(0,0,0,.5)!important;text-transform:uppercase!important;font:800 12px "Space Grotesk",sans-serif!important;letter-spacing:1px!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;}
        #__qx_popup__ #__qx_fullscreen__:hover{border-color:#526477!important;filter:brightness(1.1)!important;}
        #__qx_popup__ #__qx_apply__{width:100%!important;min-height:48px!important;height:48px!important;margin:0 0 12px 0!important;background:linear-gradient(180deg,#6ee7b7 0%,#2ecc71 45%,#1b9052 100%)!important;color:#061a0f!important;border:2px solid #5fe2a7!important;border-radius:14px!important;box-shadow:0 4px 20px rgba(46,204,113,.45),inset 0 1px 1px rgba(255,255,255,.75)!important;text-transform:uppercase!important;font:900 13px "Space Grotesk",sans-serif!important;letter-spacing:1.2px!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;}
        #__qx_popup__ #__qx_apply__:hover{filter:brightness(1.12)!important;box-shadow:0 6px 25px rgba(46,204,113,.65),inset 0 1px 1px rgba(255,255,255,.9)!important;}
        #__qx_popup__ #__qx_rm_banner__,#__qx_popup__ #__qx_edit_bal__{width:100%!important;min-height:42px!important;height:42px!important;background:linear-gradient(180deg,#242c36 0%,#161d23 100%)!important;border:1.5px solid #33404d!important;border-radius:12px!important;color:#cbd5e1!important;font:800 11px "Space Grotesk",sans-serif!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 3px 6px rgba(0,0,0,.4)!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;}
        #__qx_popup__ #__qx_rm_banner__:hover,#__qx_popup__ #__qx_edit_bal__:hover{border-color:#4d5f73!important;filter:brightness(1.1)!important;}
        #__qx_popup__ #__qx_preview__{background:#070a0d!important;border:1.5px solid #1a242f!important;border-radius:12px!important;color:#65e7ae!important;text-align:center!important;font:700 12px ui-monospace,monospace!important;padding:11px 12px!important;box-shadow:inset 0 2px 5px rgba(0,0,0,.8),0 0 12px rgba(46,204,113,.12)!important;letter-spacing:0.5px;}
        #__qx_popup__ #__qx_gl_slider__{height:6px!important;padding:0!important;accent-color:#2ecc71!important;background:#1a232c!important;border-radius:4px;}
        #__qx_popup__ .__qx_range_box{margin-top:12px;padding:14px;background:linear-gradient(180deg,#131920 0%,#0a0e12 100%);border:1.5px solid #24303c;border-radius:14px;box-shadow:inset 0 1px 0 rgba(255,255,255,.05);}
        #__qx_popup__ #__qx_lb_open__,#__qx_popup__ #__qx_ba_open__{width:100%;min-height:42px!important;height:42px!important;padding:10px 12px!important;border:1.5px solid #2ecc71!important;border-radius:12px!important;background:linear-gradient(180deg,#1b3827 0%,#0e2417 100%)!important;color:#65e7ae!important;box-shadow:0 0 12px rgba(46,204,113,.25)!important;font:900 11px "Space Grotesk",sans-serif!important;text-transform:uppercase;letter-spacing:0.5px!important;display:flex!important;align-items:center!important;justify-content:center!important;}
        #__qx_popup__ #__qx_lb_open__:hover,#__qx_popup__ #__qx_ba_open__:hover{filter:brightness(1.15)!important;border-color:#5fe2a7!important;}
        #__qx_popup__ .__qx_contacts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:11px;}
        #__qx_popup__ .__qx_contact{display:flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:9px 8px;border-radius:11px;text-decoration:none;font:800 10px "Space Grotesk",sans-serif;}
        #__qx_popup__ .__qx_contact_tg{background:linear-gradient(180deg,#162738 0%,#0c1622 100%);border:1.5px solid #38bdf8;color:#7dd3fc;box-shadow:0 0 10px rgba(56,189,248,.25);}
        #__qx_popup__ .__qx_contact_wa{background:linear-gradient(180deg,#1c2d24 0%,#0e1913 100%);border:1.5px solid #2ecc71;color:#65e7ae;box-shadow:0 0 10px rgba(46,204,113,.25);}
        #__qx_popup__ .__qx_footer{display:flex;justify-content:space-between;align-items:center;margin-top:15px;padding-top:12px;border-top:1px solid #1e2832;font:800 9px "Space Grotesk",sans-serif;color:#5b6e7f;text-transform:uppercase;}
        #__qx_popup__ .__qx_led{display:inline-block;width:6px;height:6px;border-radius:50%;background:#ef4444;box-shadow:0 0 6px #ef4444;vertical-align:middle;}
        #__qx_popup__ .__qx_scroll::-webkit-scrollbar{width:5px}
        #__qx_popup__ .__qx_scroll::-webkit-scrollbar-thumb{background:#2a3644;border-radius:10px}
        @media(max-width:420px){#__qx_popup__{align-items:flex-end!important}#__qx_popup__ .__qx_sheet{width:100%!important;max-width:none!important;margin:0!important;border-radius:20px 20px 0 0!important;border-width:2px 0 0!important;box-shadow:0 -14px 44px rgba(0,0,0,.6)!important}#__qx_popup__ .__qx_scroll{max-height:88vh}#__qx_popup__ .__qx_header{padding:12px 14px 11px!important}#__qx_popup__ .__qx_title{font-size:16px!important}#__qx_popup__ .__qx_status{padding:4px 7px!important;font-size:9px!important}#__qx_popup__ .__qx_expiry{font-size:8px!important}#__qx_popup__ .__qx_body{padding:12px 14px 16px!important}}
`;
    // Only check head before appending popup style
      const _pTarget = document.head || document.documentElement;
      if (_pTarget) _pTarget.appendChild(st);
    }
    const overlay = document.createElement("div");
    overlay.id = "__qx_popup__";
    overlay.style.cssText =
      "position:fixed;inset:0;background:rgba(10,14,18,.68);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);";
    const sheet = document.createElement("div");
    sheet.className = "__qx_sheet";
    sheet.style.cssText = "color:#15181d;animation:__qxUp .28s cubic-bezier(.16,1,.3,1);";
    sheet.innerHTML = `
      <div class="__qx_scroll">
      <div class="__qx_header">
        <div style="display:flex;align-items:center;gap:11px;">
          <div class="__qx_brand"><img src="https://hk-coder.vercel.app/hk-logo.png" alt="HK CODER" style="width:100%;height:100%;object-fit:contain;display:block;border-radius:7px;"/></div>
          <div style="flex:1;min-width:0;">
            <div class="__qx_kicker"><i class="__qx_led"></i> HK CODER · CONTROL MENU</div>
            <h2 class="__qx_title">Quick Settings</h2>
          </div>
          <div class="__qx_status_wrap">
            <div class="__qx_status"><i></i> Active</div>
            <div id="__qx_expiry__" class="__qx_expiry" aria-label="Key remaining time" style="display:none;"></div>
          </div>
          <button id="__qx_close__" aria-label="Close">&#10005;</button>
        </div>
      </div>
      <div class="__qx_body">
        <div class="__qx_section">
        <div class="__qx_section_head"><span>Your profile <i class="__qx_led"></i></span><span>01</span></div>
        <label>Display name <i class="__qx_led"></i></label>
        <input id="__qx_name__" type="text" placeholder="e.g. BNDA CoDeX" autocomplete="off" style="width:100%;margin-bottom:11px;outline:none;-webkit-appearance:none;"/>
        <label>Market region <i class="__qx_led"></i></label>
        <select id="__qx_flag__" style="width:100%;outline:none;cursor:pointer;-webkit-appearance:none;">
          <option value="flag-pk">&#127477;&#127472; Pakistan</option>
          <option value="flag-in">&#127470;&#127475; India</option>
          <option value="flag-bd">&#127463;&#127465; Bangladesh</option>
          <option value="flag-lk">&#127473;&#127472; Sri Lanka</option>
          <option value="flag-ae">&#127462;&#127466; UAE</option>
          <option value="flag-sa">&#127480;&#127462; Saudi Arabia</option>
          <option value="flag-us">&#127482;&#127480; USA</option>
          <option value="flag-gb">&#127468;&#127463; UK</option>
          <option value="flag-ng">&#127475;&#127468; Nigeria</option>
          <option value="flag-br">&#127463;&#127479; Brazil</option>
          <option value="flag-id">&#127470;&#127465; Indonesia</option>
          <option value="flag-ph">&#127477;&#127469; Philippines</option>
          <option value="flag-eg">&#127466;&#127468; Egypt</option>
          <option value="flag-tr">&#127481;&#127479; Turkey</option>
          <option value="flag-mx">&#127474;&#127485; Mexico</option>
          <option value="flag-ke">&#127472;&#127466; Kenya</option>
          <option value="flag-np">&#127475;&#127477; Nepal</option>
          <option value="flag-mm">&#127474;&#127474; Myanmar</option>
          <option value="flag-th">&#127481;&#127469; Thailand</option>
          <option value="flag-vn">&#127483;&#127475; Vietnam</option>
          <option value="flag-my">&#127474;&#127486; Malaysia</option>
          <option value="flag-gh">&#127468;&#127469; Ghana</option>
          <option value="flag-tz">&#127481;&#127487; Tanzania</option>
          <option value="flag-ug">&#127482;&#127468; Uganda</option>
          <option value="flag-et">&#127466;&#127481; Ethiopia</option>
          <option value="flag-za">&#127487;&#127462; South Africa</option>
          <option value="flag-iq">&#127470;&#127478; Iraq</option>
          <option value="flag-ir">&#127470;&#127479; Iran</option>
          <option value="flag-kw">&#127472;&#127484; Kuwait</option>
          <option value="flag-qa">&#127478;&#127462; Qatar</option>
          <option value="flag-om">&#127476;&#127474; Oman</option>
          <option value="flag-jo">&#127471;&#127476; Jordan</option>
          <option value="flag-ma">&#127474;&#127462; Morocco</option>
          <option value="flag-dz">&#127465;&#127487; Algeria</option>
          <option value="flag-tn">&#127481;&#127475; Tunisia</option>
          <option value="flag-ly">&#127473;&#127486; Libya</option>
          <option value="flag-sd">&#127480;&#127465; Sudan</option>
          <option value="flag-co">&#127464;&#127476; Colombia</option>
          <option value="flag-ar">&#127462;&#127479; Argentina</option>
          <option value="flag-pe">&#127477;&#127466; Peru</option>
          <option value="flag-ve">&#127483;&#127466; Venezuela</option>
          <option value="flag-cl">&#127464;&#127473; Chile</option>
          <option value="flag-ru">&#127479;&#127482; Russia</option>
          <option value="flag-ua">&#127482;&#127462; Ukraine</option>
          <option value="flag-kz">&#127472;&#127487; Kazakhstan</option>
          <option value="flag-uz">&#127482;&#127487; Uzbekistan</option>
          <option value="flag-de">&#127465;&#127466; Germany</option>
          <option value="flag-fr">&#127467;&#127479; France</option>
          <option value="flag-it">&#127470;&#127481; Italy</option>
          <option value="flag-es">&#127466;&#127480; Spain</option>
          <option value="flag-pt">&#127477;&#127481; Portugal</option>
          <option value="flag-cn">&#127464;&#127475; China</option>
          <option value="flag-jp">&#127471;&#127477; Japan</option>
          <option value="flag-kr">&#127472;&#127479; South Korea</option>
          <option value="flag-ca">&#127464;&#127462; Canada</option>
          <option value="flag-au">&#127462;&#127482; Australia</option>
        </select></div>
        <div class="__qx_section">
        <div class="__qx_section_head"><span>Balance settings <i class="__qx_led"></i></span><span>03</span></div>
        <label>Base Balance · P&amp;L threshold <i class="__qx_led"></i></label>
        <input id="__qx_base__" type="number" placeholder="e.g. 500" inputmode="numeric" style="width:100%;margin-bottom:10px;outline:none;-webkit-appearance:none;"/>
        <div id="__qx_preview__">Balance: calculating...</div>
        </div>
        <button id="__qx_fullscreen__" type="button"><span>[ ] FULLSCREEN</span> <i class="__qx_led"></i></button>
        <button id="__qx_apply__" type="button"><span>&#10003; DONE</span> <i class="__qx_led"></i></button>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
          <button id="__qx_rm_banner__" type="button"><span>Remove Banner</span> <i class="__qx_led"></i></button>
          <button id="__qx_edit_bal__" type="button"><span>Edit Balance</span> <i class="__qx_led"></i></button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">
          <button id="__qx_lb_open__" type="button">Leaderboard Analytics &#8594;</button>
          <button id="__qx_ba_open__" type="button">Broker Analytics &#8594;</button>
        </div>
        <div class="__qx_range_box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-size:10px;color:#8595a5;text-transform:uppercase;font-weight:800;display:flex;align-items:center;gap:5px;">Green Line Value <i class="__qx_led"></i></span>
            <span id="__qx_gl_val__" style="font-size:13px;font-weight:800;color:#2ecc71;">${CONFIG.greenLinePct || 0}%</span>
          </div>
          <input id="__qx_gl_slider__" type="range" min="0" max="100" step="1" value="${CONFIG.greenLinePct || 0}" style="width:100%;cursor:pointer;"/>
          <div style="display:flex;justify-content:space-between;font-size:9px;color:#556677;font-family:monospace;margin-top:4px;">
            <span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
          </div>
        </div>
        ${typeof window.__hkToggleTradeHistory === "function" ? `
        <div class="__qx_range_box" style="margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <div style="font-size:10px;color:#8595a5;text-transform:uppercase;font-weight:800;display:flex;align-items:center;gap:5px;">Trade History Edit <i class="__qx_led"></i></div>
            <div style="font-size:9px;color:#64748b;margin-top:2px;">Show pencil &amp; trash buttons on trades</div>
          </div>
          <label style="position:relative;display:inline-block;width:44px;height:24px;flex:0 0 auto;cursor:pointer;margin:0;">
            <input id="__qx_th_toggle__" type="checkbox" ${CONFIG.tradeHistoryEdit ? "checked" : ""} style="opacity:0;width:0;height:0;position:absolute;"/>
            <span id="__qx_th_track__" style="position:absolute;inset:0;border-radius:999px;background:${CONFIG.tradeHistoryEdit ? "#6ceab2" : "#e5e7eb"};border:1.5px solid #15181d;transition:all 0.18s ease;"></span>
            <span id="__qx_th_thumb__" style="position:absolute;top:3px;left:${CONFIG.tradeHistoryEdit ? "23px" : "3px"};width:16px;height:16px;border-radius:50%;background:#15181d;transition:left 0.18s ease,background 0.18s ease;"></span>
          </label>
        </div>` : ""}
        <div class="__qx_contacts">
          <a class="__qx_contact __qx_contact_wa" href="${(window.__BNDA_WA_CHANNEL__ || "#")}" target="_blank" rel="noreferrer"><span>💬</span> WhatsApp</a>
          <a class="__qx_contact __qx_contact_tg" href="${(window.__BNDA_TG_CHANNEL__ || "#")}" target="_blank" rel="noreferrer"><span>✈️</span> Telegram</a>
        </div>
        <div class="__qx_footer"><span>BNDA CODER</span><span>Settings apply instantly</span></div>
      </div></div>`;
    overlay.appendChild(sheet);
    document.body.appendChild(overlay);
    const getPopupExpiryTs = () => {
      try {
        const raw = localStorage.getItem("qx_lic_cache");
        if (raw) {
          const c = JSON.parse(raw);
          if (c && Object.prototype.hasOwnProperty.call(c, "expireAt")) {
            const parsed = Number(c.expireAt);
            return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
          }
        }
      } catch (e) {}
      return null;
    };
    const formatPopupExpiry = (ts) => {
      if (!ts) return "Lifetime";
      const diff = ts - Date.now();
      if (diff <= 0) return "Expired";
      const totalSec = Math.floor(diff / 1000);
      const d = Math.floor(totalSec / 86400);
      if (d > 3000) return "Lifetime";
      const h = Math.floor((totalSec % 86400) / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;
      if (d >= 1) {
        return `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
      }
      if (h >= 1) {
        return `${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
      }
      if (m >= 1) {
        return `${m}m ${String(s).padStart(2, "0")}s`;
      }
      return `${s}s`;
    };
    const expiryTs = getPopupExpiryTs();
    const expiryEl = document.getElementById("__qx_expiry__");
    const renderPopupExpiry = () => {
      if (!expiryEl || !expiryEl.isConnected || expiryTs === null) return false;
      const label = formatPopupExpiry(expiryTs);
      expiryEl.style.display = "block";
      expiryEl.textContent = label;
      expiryEl.title = label === "Lifetime" ? "Key validity: Lifetime" : label === "Expired" ? "Key has expired" : `Key expires in ${label}`;
      expiryEl.classList.remove("is-warning", "is-expired");
      if (expiryTs) {
        const diff = expiryTs - Date.now();
        if (diff <= 0) expiryEl.classList.add("is-expired");
        else if (diff < 86400000) expiryEl.classList.add("is-warning");
      }
      return Boolean(expiryTs && expiryTs - Date.now() > 0 && (expiryTs - Date.now()) / 86400000 <= 3000);
    };
    if (renderPopupExpiry()) {
      const expiryTimer = setInterval(() => {
        if (!renderPopupExpiry()) clearInterval(expiryTimer);
      }, 1000);
    }
    document.getElementById("__qx_name__").value = CONFIG.lname;
    document.getElementById("__qx_base__").value = CONFIG.baseBalance;
    document.getElementById("__qx_flag__").value = CONFIG.flagCode;
    function updatePreview() {
      const base = parseFloat(document.getElementById("__qx_base__").value) || 0;
      const bal = getLiveBalance();
      const curr = bal ? bal.num : 0;
      const diff = curr - base;
      const sign = diff >= 0 ? "+" : "";
      const color = diff >= 0 ? "#4ade80" : "#f87171";
      document.getElementById("__qx_preview__").innerHTML =
        `Balance: <b>$${curr.toFixed(2)}</b> | Base: <b>$${base}</b> | PNL: <span style="color:${color};font-weight:700;">${sign}$${Math.abs(diff).toFixed(2)}</span>`;
    }
    updatePreview();
    const applyPanelSettings = () => {
      const nameVal = document.getElementById("__qx_name__").value.trim();
      if (nameVal) {
        CONFIG.lname = nameVal;
        try {
          localStorage.setItem("qx_leaderboard_name", nameVal);
          localStorage.setItem("qx_lname", nameVal);
        } catch (e) {}
      }
      CONFIG.flagCode = document.getElementById("__qx_flag__").value;
      CONFIG.positionHeaderFlag = CONFIG.flagCode;
      try {
        localStorage.setItem("qx_flag_code", CONFIG.flagCode);
      } catch (e) {}
      CONFIG.baseBalance = parseFloat(document.getElementById("__qx_base__").value) || 0;
      try {
        localStorage.setItem("qx_base_balance", String(CONFIG.baseBalance));
      } catch (e) {}
      runAll();
    };
    document.getElementById("__qx_name__").addEventListener("input", applyPanelSettings);
    document.getElementById("__qx_flag__").addEventListener("change", applyPanelSettings);
    document.getElementById("__qx_lb_open__").addEventListener("click", showLeaderboardAnalyticsPanel);
    document.getElementById("__qx_ba_open__").addEventListener("click", showBrokerAnalyticsPanel);
    document.getElementById("__qx_base__").addEventListener("input", () => {
      updatePreview();
      applyPanelSettings();
    });
    document.getElementById("__qx_fullscreen__").addEventListener("click", () => {
      goFullscreenNow();
    });
    const slider = document.getElementById("__qx_gl_slider__");
    const glVal = document.getElementById("__qx_gl_val__");
    const currentGl = CONFIG.greenLinePct || 0;
    slider.value = currentGl;
    glVal.textContent = currentGl + "%";
    if (currentGl > 0) _updateGreenLine(currentGl);
    slider.addEventListener("input", () => {
      const v = parseFloat(slider.value) || 0;
      glVal.textContent = v + "%";
      CONFIG.greenLinePct = v;
      try {
        localStorage.setItem("qx_green_line", String(v));
        localStorage.setItem("qx_green_line_pct", String(v));
      } catch (e) {}
      _updateGreenLine(v);
    });
    document.getElementById("__qx_edit_bal__").addEventListener("click", () => {
      applyPopupThemeStyles();
      const existing = document.getElementById("__qx_bal_popup__");
      if (existing) existing.remove();
      const pop = document.createElement("div");
      pop.id = "__qx_bal_popup__";
      pop.style.cssText =
        'position:fixed;inset:0;background:rgba(10,14,18,.68);z-index:9999999;display:flex;align-items:center;justify-content:center;padding:14px;font-family:"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;backdrop-filter:blur(8px);';
      pop.innerHTML = `
        <div style="width:100%;max-width:380px;background:linear-gradient(180deg,#181e24 0%,#101418 50%,#090c0f 100%);border-radius:22px;border:2px solid #2d3640;padding:24px 20px 20px;box-shadow:0 25px 70px rgba(0,0,0,.85),0 0 20px rgba(46,204,113,.15);color:#fff;box-sizing:border-box;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
            <div style="width:44px;height:44px;border:2px solid #15181d;border-radius:13px;background:#65e7ae;display:flex;align-items:center;justify-content:center;font-size:21px;box-shadow:2px 2px 0 #15181d;">💰</div>
            <div><div style="font-size:9px;color:#66706b;text-transform:uppercase;font-weight:800;letter-spacing:1px;">BNDA CODER · BALANCE</div>
            <h2 style="font-size:17px;font-weight:900;color:#fff;margin:3px 0 0;">Edit Demo Balance</h2></div>
          </div>
          <label style="display:block;margin-bottom:6px;color:#66706b;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.65px;">Display amount</label>
          <input id="__qx_bal_input__" type="number" placeholder="e.g. 10000" inputmode="numeric" style="width:100%;height:50px;padding:0 14px;border-radius:12px;border:1.5px solid #25292f;background:#090d10;border:1.5px solid #252f3a;color:#fff;font-size:15px;font-weight:700;box-sizing:border-box;outline:none;-webkit-appearance:none;margin-bottom:16px;box-shadow:inset 0 2px 4px rgba(0,0,0,.6);"/>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <button id="__qx_bal_cancel__" style="min-height:46px;padding:13px;border-radius:12px;border:1.5px solid #15181d;background:linear-gradient(180deg,#222a33 0%,#151b22 100%);color:#cbd5e1;border:1.5px solid #33404d;font-size:13px;font-weight:800;cursor:pointer;-webkit-appearance:none;">Cancel</button>
            <button id="__qx_bal_confirm__" style="min-height:46px;padding:13px;border-radius:12px;border:2px solid #15181d;background:linear-gradient(180deg,#65e7ae 0%,#2ecc71 45%,#188d4e 100%);color:#071910;font-size:13px;font-weight:900;box-shadow:0 4px 15px rgba(46,204,113,.4);cursor:pointer;-webkit-appearance:none;">✓ Apply</button>
          </div>
        </div>`;
      document.body.appendChild(pop);
      const balInput = document.getElementById("__qx_bal_input__");
      if (CONFIG.customDemoDisplay) {
        const cleanDemo = String(CONFIG.customDemoDisplay).replace(/[$,\s]/g, "");
        if (cleanDemo && !isNaN(parseFloat(cleanDemo))) balInput.value = cleanDemo;
      }
      balInput.focus();
      const closeBal = () => {
        pop.remove();
      };
      document.getElementById("__qx_bal_cancel__").addEventListener("click", closeBal);
      pop.addEventListener("click", (e) => {
        if (e.target === pop) closeBal();
      });
      const submitBal = () => {
        const raw = balInput.value.trim();
        const demoLink = getAccountLink(true);
        const demoBal = demoLink?.closest(".keZDF, .RDtBn, .k8H4a, .d3TMs, li")?.querySelector(".YnoT0");
        if (!raw) {
          CONFIG.customDemoDisplay = null;
          try { localStorage.removeItem("qx_custom_demo_display"); } catch (_) {}
          if (demoBal) delete demoBal.dataset.hkW;
          fixUsermenuTrigger();
          pop.remove();
          return;
        }
        const num = parseFloat(raw);
        if (isNaN(num) || num < 0) return;
        const formatted = "$" + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        CONFIG.customDemoDisplay = formatted;
        try { localStorage.setItem("qx_custom_demo_display", formatted); } catch (_) {}
        if (demoBal) {
          demoBal.textContent = formatted;
          demoBal.dataset.hkW = formatted;
        }
        fixUsermenuTrigger();
        pop.remove();
      };
      document.getElementById("__qx_bal_confirm__").addEventListener("click", submitBal);
      balInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") submitBal();
      });
    });
    document.getElementById("__qx_rm_banner__").addEventListener("click", () => {
      CONFIG.removeBanner = true;
      try { localStorage.setItem("qx_remove_banners", "1"); } catch (_) {}
      applyBannerRemoval();
    });
    const thToggle = document.getElementById("__qx_th_toggle__");
    if (thToggle && typeof window.__hkToggleTradeHistory === "function") {
      thToggle.addEventListener("change", () => {
        const on = Boolean(thToggle.checked);
        const track = document.getElementById("__qx_th_track__");
        const thumb = document.getElementById("__qx_th_thumb__");
        if (track) {
          track.style.background = on ? "#6ceab2" : "#e5e7eb";
          track.style.borderColor = "#15181d";
        }
        if (thumb) {
          thumb.style.left = on ? "23px" : "3px";
          thumb.style.background = "#15181d";
        }
        window.__hkToggleTradeHistory(on);
      });
    }
    const closeQuickMenu = () => {
      overlay.remove();
    };
    document.getElementById("__qx_close__").addEventListener("click", closeQuickMenu);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeQuickMenu();
    });
    document.getElementById("__qx_apply__").addEventListener("click", () => {
      applyPanelSettings();
      overlay.remove();
    });
  }

  // ============================================================
  // CORE FUNCTIONS
  // ============================================================

  // Address bar cleanup: show /trade instead of /trade-room (no reload, no navigation).
  function cleanTradeRoomURL() {
    try {
      const u = new URL(window.location.href);
      // Any trade variant (/trade-room, /trade_room, /trade2, /trade/..., etc.) -> /trade
      const m = u.pathname.match(/^(\/[a-z]{2})?\/trade([\/_-].*|\d+.*)?$/i);
      if (m && (m[1] !== undefined || m[2] !== undefined) && u.pathname !== (m[1] || "") + "/trade") {
        const clean = (m[1] || "") + "/trade";
        history.replaceState(null, "", clean + u.search + u.hash);
      }
    } catch (_) {}
  }

  // ============================================================
  // POST-LOAD ROUTE-TABLE SPLICE & DOCUMENT.TITLE PIN (zero-extension bookmarklet support)
  // ============================================================
  const PINNED_TITLE = "Live trading | Quotex";
  const TRADE_TITLE_RE = /^(?:Demo trading \| Quotex|Live trading \| Quotex|Quotex demo account \| QxBroker demo)$/i;

  function _getWebpackRequire() {
    try {
      if (typeof window.__bmWpReq === "function") return window.__bmWpReq;
      if (!Array.isArray(window.webpackChunk)) return null;
      let req = null;
      window.webpackChunk.push([["__bm_s3_" + Date.now()], {}, (r) => { req = r; }]);
      if (typeof req === "function") {
        window.__bmWpReq = req;
        return req;
      }
    } catch (_) {}
    return null;
  }

  // Dynamic req.m factory-shape discovery (no req.c, no hardcoded module IDs):
  // splices '/en/trade' from Quotex's route-checker table so #restoreLocation treats
  // '/en/trade' as non-matching (null) and never invokes its boot-cached replaceUrl.
  function spliceLiveRouteFromTable() {
    if (window.__bmRouteTableSpliced) return true;
    try {
      const req = _getWebpackRequire();
      if (!req || !req.m) return false;
      let found = false;
      for (const [id, fn] of Object.entries(req.m)) {
        const s = String(fn);
        if (s.length < 600 && /\[\s*\{\s*['"]?path['"]?\s*:/.test(s)) {
          const exp = req(Number(id));
          for (const v of Object.values(exp || {})) {
            if (Array.isArray(v) && v.some((x) => x && typeof x.path === "string" && /\/demo-trade$/i.test(x.path))) {
              const idx = v.findIndex((x) => x && typeof x.path === "string" && /\/trade$/i.test(x.path));
              if (idx !== -1) v.splice(idx, 1);
              found = true;
            }
          }
        }
      }
      if (found) window.__bmRouteTableSpliced = true;
      return found;
    } catch (_) {
      return false;
    }
  }

  function findHelmetFiber() {
    try {
      const root =
        document.getElementById("root") ||
        document.querySelector("#app, [data-reactroot]") ||
        (document.body && document.body.firstElementChild);
      if (!root) return { onChange: null, helmetProto: null };
      const rk = Object.getOwnPropertyNames(root).find(
        (k) => k.startsWith("__reactContainer") || k.startsWith("__reactFiber"),
      );
      if (!rk) return { onChange: null, helmetProto: null };
      const stack = [root[rk]];
      const seen = new Set();
      let steps = 0;
      let onChange = null;
      let helmetProto = null;
      while (stack.length && steps < 2500) {
        const n = stack.pop();
        if (!n || seen.has(n)) continue;
        seen.add(n);
        steps++;
        const mp = n.memoizedProps;
        if (mp && typeof mp.onChangeClientState === "function") {
          if (!onChange) onChange = mp.onChangeClientState;
          if (!helmetProto && n.type && n.type.prototype && typeof n.type.prototype.mapChildrenToProps === "function") {
            helmetProto = n.type.prototype;
          }
          if (onChange && helmetProto) break;
        }
        if (n.child) stack.push(n.child);
        if (n.sibling) stack.push(n.sibling);
      }
      return { onChange, helmetProto };
    } catch (_) {
      return { onChange: null, helmetProto: null };
    }
  }

  function installTitlePin() {
    try {
      window.__bmPinnedTitle = PINNED_TITLE;
      const rewriteTitle = (val) => {
        const s = String(val == null ? "" : val);
        return TRADE_TITLE_RE.test(s.trim()) ? window.__bmPinnedTitle : s;
      };

      // Idempotent scoped setter wraps (Node.prototype.textContent stays untouched!)
      if (!window.__bmTitlePinInstalled) {
        window.__bmTitlePinInstalled = true;

        const docTitleDesc = Object.getOwnPropertyDescriptor(Document.prototype, "title");
        if (docTitleDesc && docTitleDesc.configurable && docTitleDesc.set) {
          const origDocSet = docTitleDesc.set;
          const origDocGet = docTitleDesc.get;
          Object.defineProperty(Document.prototype, "title", {
            configurable: true,
            enumerable: docTitleDesc.enumerable,
            get() { return origDocGet.call(this); },
            set(v) {
              const next = rewriteTitle(v);
              if (origDocGet.call(this) === next) return;
              return origDocSet.call(this, next);
            },
          });
        }

        const titleTextDesc = Object.getOwnPropertyDescriptor(HTMLTitleElement.prototype, "text");
        if (titleTextDesc && titleTextDesc.configurable && titleTextDesc.set) {
          const origTextSet = titleTextDesc.set;
          const origTextGet = titleTextDesc.get;
          Object.defineProperty(HTMLTitleElement.prototype, "text", {
            configurable: true,
            enumerable: titleTextDesc.enumerable,
            get() { return origTextGet.call(this); },
            set(v) {
              const next = rewriteTitle(v);
              if (origTextGet.call(this) === next) return;
              return origTextSet.call(this, next);
            },
          });
        }

        const nodeTextDesc = Object.getOwnPropertyDescriptor(Node.prototype, "textContent");
        const titleEl = document.querySelector("title");
        if (titleEl && nodeTextDesc && nodeTextDesc.set) {
          const origNodeSet = nodeTextDesc.set;
          const origNodeGet = nodeTextDesc.get;
          Object.defineProperty(titleEl, "textContent", {
            configurable: true,
            enumerable: true,
            get() { return origNodeGet.call(this); },
            set(v) {
              const next = rewriteTitle(v);
              if (origNodeGet.call(this) === next) return;
              return origNodeSet.call(this, next);
            },
          });
        }
      }

      // Canonical Helmet.prototype.mapChildrenToProps out.title wrap + 0xd2eb watchdog re-target
      const { onChange, helmetProto } = findHelmetFiber();
      if (helmetProto && !helmetProto.__bmMapWrapped) {
        helmetProto.__bmMapWrapped = true;
        const origMap = helmetProto.mapChildrenToProps;
        helmetProto.mapChildrenToProps = function () {
          const out = origMap.apply(this, arguments);
          if (out && typeof out.title === "string") out.title = rewriteTitle(out.title);
          return out;
        };
      }
      if (onChange && !window.__bmHelmetSynced) {
        window.__bmHelmetSynced = true;
        onChange({ title: window.__bmPinnedTitle });
      }
      if (TRADE_TITLE_RE.test((document.title || "").trim())) {
        document.title = window.__bmPinnedTitle;
      }
    } catch (_) {}
  }

  let __qxFixUrlLast = 0;
  let __qxFixUrlReverts = 0;
  let __qxSwitchingToDemo = false;
  function fixURL() {
    try {
      // Do NOT rewrite /en/demo-trade -> /en/trade while an SPA Live->Demo recovery switch
      // is in flight, or before Quotex boots its React account guard & WebSocket!
      if (document.readyState === "loading" || __qxSwitchingToDemo) return;
      const u = new URL(window.location.href);
      if (/\/demo(-trade)?(\/|$|\?)/i.test(u.pathname)) {
        try { localStorage.setItem("__hk_demo_path__", u.pathname); } catch (_) {}
        // In document_start mode (Tampermonkey/extension), shadow roots are captured;
        // in post-load bookmarklet mode, wait for qx-usermenu-trigger then dynamically splice
        // '/en/trade' from Quotex's route-checker table via req.m before calling replaceState.
        const hasEarlyHooks = getTriggerRoots().length > 0;
        if (!hasEarlyHooks) {
          if (document.readyState !== "complete" && !document.querySelector("qx-usermenu-trigger")) return;
          if (!spliceLiveRouteFromTable()) return;
        }
        if (__qxFixUrlReverts >= 2) return;
        const now = Date.now();
        if (__qxFixUrlLast && now - __qxFixUrlLast < 5000) __qxFixUrlReverts++;
        __qxFixUrlLast = now;
        const langMatch = u.pathname.match(/^(\/[a-z]{2})/i);
        const lang = langMatch ? langMatch[1] : "";
        const rest = u.pathname.replace(/^(\/[a-z]{2})?\/demo(-trade)?/i, "") || "";
        const cleanPath = (lang || "") + "/trade" + rest;
        history.replaceState(history.state, "", cleanPath + u.search + u.hash);
      }
    } catch (_) {}
    cleanTradeRoomURL();
  }

  // New qx-usermenu-trigger (shadow DOM) helpers
  function getTriggerRoots() {
    const map = window.__hkShadowRoots;
    const out = [];
    document.querySelectorAll("qx-usermenu-trigger").forEach((el) => {
      const r = el.shadowRoot || (map && map.get(el));
      if (r) out.push(r);
    });
    return out;
  }
  let __lastTriggerWritten = null,
    __realTriggerBal = null;
  const __observedTriggerRoots = new WeakSet();
  var __hkAdoptedSheets = new WeakMap();
  var __hkAdoptedSigs = new WeakMap();
  var __hkLevelIcons = {
    "icon-profile-level-standart":
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 17"><path d="M5.05566 10.5466L4.30542 13.3466C4.25301 13.5422 4.33215 13.7491 4.50159 13.8605C4.54403 13.888 4.58978 13.9081 4.63687 13.9207C4.77814 13.9585 4.93237 13.9287 5.051 13.8337L7.28606 12.0437L5.05566 10.5466Z" fill="#35CB01"/><path d="M16.9012 2.41432C16.7887 2.27871 16.61 2.21658 16.4378 2.25522L0.953858 5.70908C0.770789 5.74997 0.630067 5.89603 0.594982 6.08009C0.560339 6.26492 0.639064 6.45166 0.794221 6.556L4.22453 8.85853L14.1089 4.13719L5.87703 9.96713L11.626 13.8259C11.6689 13.8542 11.7162 13.876 11.7657 13.8892C11.8478 13.9112 11.9353 13.9107 12.0187 13.8865C12.1522 13.8472 12.2616 13.7504 12.317 13.6235L16.9697 2.89985C17.0398 2.73745 17.0135 2.55053 16.9012 2.41432Z" fill="#35CB01"/></svg>',
      ),
    "icon-profile-level-pro":
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 17"><path fill-rule="evenodd" clip-rule="evenodd" d="M17.4994 3.24342C17.4825 1.80043 16.7441 1.00569 15.4202 1.00569C14.9079 1.00569 14.4141 1.12497 14.0914 1.22449C14.1235 0.634677 14.124 0.2706 14.124 0.252503L14.124 0H3.8762V0.252469C3.8762 0.261103 3.87707 0.630925 3.90957 1.22479C3.58684 1.1252 3.09264 1.00569 2.57976 1.00569C1.25595 1.00569 0.517546 1.80039 0.500612 3.24342C0.483944 4.663 0.807674 5.92664 1.46274 6.99931C2.10588 8.05246 2.92792 8.68707 3.50429 9.03391C4.42744 9.58952 5.35005 9.70615 5.96152 9.70615C6.11226 9.70615 6.25749 9.69904 6.39333 9.68503L6.41946 9.68207C6.7151 10.0005 7.03381 10.2555 7.37438 10.4451C7.62543 10.5848 7.80004 10.8284 7.85987 11.1085C7.52137 11.2138 7.2749 11.5301 7.2749 11.9029C7.2749 12.284 7.53266 12.6058 7.88285 12.7038V13.7634H6.51681V14.8692H5.16876V17H12.8314V14.8692H11.4834V13.7634H10.1173V12.7038C10.4675 12.6058 10.7253 12.284 10.7253 11.9029C10.7253 11.5301 10.4788 11.2138 10.1403 11.1085C10.2002 10.8284 10.3747 10.5848 10.6258 10.4451C10.9656 10.256 11.2865 9.99959 11.5814 9.6822C11.6859 9.69379 11.8425 9.70611 12.0384 9.70611H12.0386C12.65 9.70611 13.5726 9.58942 14.4956 9.03388C15.072 8.687 15.8941 8.05243 16.5372 6.99928C17.1924 5.92664 17.5161 4.66297 17.4994 3.24342ZM13.9578 2.82316C14.2999 2.70929 14.7432 2.59446 15.1404 2.59446C15.4734 2.59446 15.7131 2.67582 15.853 2.83627C16.0138 3.0207 16.0656 3.33052 16.007 3.75722C15.7628 5.53464 14.9922 6.92207 13.837 7.66388C13.4346 7.92229 13.0013 8.02905 12.6381 8.06697C13.4063 6.4521 13.7781 4.42597 13.9578 2.82316ZM5.32042 7.98178C4.8925 7.05787 4.54965 5.91397 4.30132 4.58189C4.18697 3.9685 4.1034 3.37015 4.04227 2.8235C3.70008 2.70957 3.25635 2.59458 2.85888 2.59458C2.52592 2.59458 2.28612 2.6759 2.14624 2.83635C1.98544 3.02072 1.93364 3.33057 1.99224 3.75731C2.23638 5.53472 3.00703 6.92212 4.1622 7.66396C4.56442 7.92224 4.99752 8.02896 5.36057 8.06699L5.35521 8.0557C5.34357 8.0312 5.33191 8.00665 5.32042 7.98178Z" fill="#FF8A00"/><circle cx="8.99956" cy="5.40898" r="1.54545" fill="white"/></svg>',
      ),
    "icon-profile-level-vip":
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 17"><path d="M11.9383 4.45269L10.2262 1H7.82899L6.27246 4.45269H11.9383Z" fill="#B366FF"/><path d="M6.18457 5.60352L8.98997 14.445L12.2115 5.60352H6.18457Z" fill="#B366FF"/><path d="M0.5 5.60352L8.41142 15.9999L8.41713 15.9851L5.11329 5.60352H0.5Z" fill="#B366FF"/><path d="M6.70626 1H2.75716L0.5 4.45269H5.14973L6.70626 1Z" fill="#B366FF"/><path d="M13.087 4.45269H17.5002L15.2436 1H11.375L13.087 4.45269Z" fill="#B366FF"/><path d="M9.49902 15.9316L9.52237 15.9999L17.4999 5.60352H13.3052L9.49902 15.9316Z" fill="#B366FF"/></svg>',
      ),
  };
  function __applyAdoptedCss(root, cssText) {
    if (!root) return false;
    if (__hkAdoptedSigs.get(root) === cssText) return true;
    try {
      if (typeof CSSStyleSheet !== "function" || !("adoptedStyleSheets" in root)) return false;
      var sheet = __hkAdoptedSheets.get(root);
      if (!sheet) {
        sheet = new CSSStyleSheet();
        __hkAdoptedSheets.set(root, sheet);
      }
      sheet.replaceSync(cssText);
      var current = Array.from(root.adoptedStyleSheets || []);
      if (current.indexOf(sheet) === -1) root.adoptedStyleSheets = current.concat([sheet]);
      __hkAdoptedSigs.set(root, cssText);
      return true;
    } catch (e) {
      return false;
    }
  }
  function __getShadowEntries(tagName) {
    var out = [];
    var target = String(tagName || "").toLowerCase();
    var reg = window.__hkShadowRegistry;
    if (reg && typeof reg.forEach === "function") {
      Array.from(reg).forEach(function (entry) {
        if (!entry || !entry.host || !entry.host.isConnected) {
          reg.delete(entry);
          return;
        }
        if (entry.tag === target && entry.root) out.push(entry);
      });
    }
    if (!out.length) {
      var roots = window.__hkShadowRoots;
      document.querySelectorAll(target).forEach(function (el) {
        var r = el.shadowRoot || (roots && roots.get(el));
        if (r) out.push({ tag: target, host: el, root: r });
      });
    }
    return out;
  }
  function __readShadowPlainText(root) {
    if (!root) return "";
    var span = root.querySelector("span");
    if (span) return (span.textContent || "").trim();
    return (root.textContent || "").replace(/:export\{[^}]*\}/g, "").trim();
  }
  // No-op: never attach a MutationObserver that writes back into Quotex's closed shadow roots,
  // because Quotex's anti-tamper observer rebuilds the shadow root on DOM mutation and freezes Chrome.
  function observeTriggerRoot() {}
  function __clearAdoptedCss(root) {
    if (!root) return;
    try {
      var sheet = __hkAdoptedSheets.get(root);
      if (sheet && "adoptedStyleSheets" in root) {
        root.adoptedStyleSheets = Array.from(root.adoptedStyleSheets || []).filter(function (s) { return s !== sheet; });
      }
      __hkAdoptedSigs.delete(root);
    } catch (e) {}
  }
  function getRowAccountKind(el) {
    const row = el && el.closest ? el.closest(".keZDF, .RDtBn, .k8H4a, .d3TMs, li") : null;
    if (!row) return null;
    if (row.querySelector('a[href*="demo-trade"], a[href*="/demo"]')) return "demo";
    const links = row.querySelectorAll('a[href*="/trade"]');
    for (const a of links) {
      const href = a.getAttribute("href") || "";
      if (/\/trade(\/|$|\?|#)/i.test(href) && !/demo/i.test(href)) return "live";
    }
    return null;
  }
  function getAccountLink(isDemo) {
    const legacySel = isDemo
      ? 'a.HCrT2[href*="demo"], a.yBslY[href*="demo"], a.oAjwd[href*="demo"]'
      : 'a.HCrT2[href*="/trade"]:not([href*="demo"]), a.yBslY[href*="/trade"]:not([href*="demo"]), a.oAjwd[href*="/trade"]:not([href*="demo"])';
    const found = document.querySelector(legacySel);
    if (found) return found;
    for (const opt of document.querySelectorAll("qx-usermenu-account-option")) {
      const a = opt.closest("a[href]");
      if (!a) continue;
      const href = a.getAttribute("href") || "";
      if (isDemo ? /\/demo(-trade)?(\/|$|\?|#)/i.test(href) : /\/trade(\/|$|\?|#)/i.test(href) && !/demo/i.test(href)) {
        return a;
      }
    }
    return null;
  }
  function getPencilEditBox(target) {
    if (!target || !target.closest) return null;
    const legacy = target.closest(".KB854, .wvFvw");
    if (legacy) return legacy;
    const li = target.closest(".keZDF, .RDtBn, .k8H4a, .d3TMs, li");
    if (!li || !li.querySelector('a[href*="demo"], svg.icon-pencil-account')) return null;
    const inp = li.querySelector('input.input-control__input, input[type="number"], input[type="text"]');
    if (!inp) return null;
    const box = inp.closest('div:has(> button)') || inp.parentElement?.parentElement;
    return box && box.contains(inp) ? box : null;
  }
  function __readDemoRowNativeBalance() {
    for (const entry of __getShadowEntries("qx-protected-text")) {
      if (getRowAccountKind(entry.host) === "demo") {
        const t = __readShadowPlainText(entry.root);
        if (t && /[\d.,]/.test(t)) return t;
      }
    }
    const d = getAccountLink(true)?.closest(".keZDF, .RDtBn, .k8H4a, li")?.querySelector(".YnoT0");
    if (d && d.dataset.hkW !== d.textContent.trim()) {
      const t = d.textContent.trim();
      if (t && /[\d.,]/.test(t)) return t;
    }
    return "";
  }
  let __lastPencilTs = 0;
  let __pencilTargetNum = null;
  let __pencilStartBalNum = null;
  function clearPencilSettle() {
    __lastPencilTs = 0;
    __pencilTargetNum = null;
    __pencilStartBalNum = null;
  }
  function isPencilSettling(rawNum) {
    if (!__lastPencilTs) return false;
    const elapsed = Date.now() - __lastPencilTs;
    if (elapsed >= 3500) {
      clearPencilSettle();
      return false;
    }
    if (typeof rawNum === "number" && !isNaN(rawNum)) {
      if (__pencilTargetNum !== null && Math.abs(rawNum - __pencilTargetNum) < 0.005) {
        clearPencilSettle();
        return false;
      }
      if (__pencilStartBalNum !== null && Math.abs(rawNum - __pencilStartBalNum) > 0.005 && elapsed >= 150) {
        clearPencilSettle();
        return false;
      }
    }
    return true;
  }
  function readRawDomBalance() {
    const demoRowTxt = __readDemoRowNativeBalance();
    if (demoRowTxt) {
      const dn = parseFloat(demoRowTxt.replace(/[$,\s]/g, ""));
      if (!isNaN(dn) && dn >= 0) return { text: demoRowTxt, num: dn, isDemo: true };
    }
    for (const r of getTriggerRoots()) {
      const b = r.querySelector(".balance");
      if (!b) continue;
      const t = b.textContent.trim();
      if (!t || !/[\d.,]/.test(t)) continue;
      const n = parseFloat(t.replace(/[$,\s]/g, ""));
      if (isNaN(n) || n < 0) continue;
      const nameEl = r.querySelector(".name");
      const isDemoActive = Boolean(nameEl && (nameEl.classList.contains("demo") || /demo/i.test(nameEl.textContent || "")));
      if (n === 0 && !isDemoActive && _getCachedBalance()) continue;
      return { text: t, num: n, isDemo: isDemoActive };
    }
    return null;
  }
  function readTriggerBalance() {
    const raw = readRawDomBalance();
    if (raw && !isPencilSettling(raw.num)) {
      __realTriggerBal = raw.text;
      _cacheBalance({ text: raw.text, num: raw.num }, raw.isDemo);
      return { text: raw.text, num: raw.num };
    }
    // In post-load bookmarklet mode (no captured shadow roots), NEVER return a stale
    // __realTriggerBal ahead of live Guard/Redux balance updates on Buy/Sell.
    if (getTriggerRoots().length === 0) return null;
    if (!__realTriggerBal) return null;
    const n = parseFloat(__realTriggerBal.replace(/[$,\s]/g, ""));
    return isNaN(n) ? null : { text: __realTriggerBal, num: n };
  }
  function flushLiveBalanceCache() {
    try {
      const raw = readRawDomBalance() || _readReduxBalance();
      if (raw && !isPencilSettling(raw.num)) {
        __realTriggerBal = raw.text;
        _cacheBalance({ text: raw.text, num: raw.num }, raw.isDemo);
      }
    } catch (_) {}
  }
  function _isCompactTrigger(el) {
    try {
      const target = el || document.querySelector("qx-usermenu-trigger");
      if (target) {
        const h = target.getBoundingClientRect().height;
        if (h > 0 && h <= 30) return true;
        if (h > 30) return false;
      }
    } catch (_) {}
    return window.innerWidth <= 768;
  }
  function fixUsermenuTrigger() {
    const bal = getLiveBalance();
    const compactTrig = _isCompactTrigger();
    const liveText = compactTrig ? "Live" : "Live Account";
    const level = bal ? getLevelData(bal.num) : getLevelData(0);
    const levelIconKey = level.href.split("#")[1] || "icon-profile-level-standart";
    const iconUrl = __hkLevelIcons[levelIconKey] || __hkLevelIcons["icon-profile-level-standart"];
    const displayBal = CONFIG.customDisplayBalance || (bal ? bal.text : "");

    const triggerCss =
      (compactTrig ? `:host,.root{background:#2b3040!important;border-radius:6px!important;}` : ``) +
      `.name{font-size:0!important;line-height:0!important;color:#0faf59!important;}` +
      `.name::before{content:${JSON.stringify(liveText)}!important;font-family:Roboto,Arial,Helvetica,sans-serif!important;font-size:${compactTrig ? "9.5px" : "10px"}!important;line-height:1!important;font-weight:${compactTrig ? "500" : "900"}!important;color:#0faf59!important;text-transform:uppercase!important;letter-spacing:${compactTrig ? "0.02em" : "0.01em"}!important;white-space:nowrap!important;display:inline-block!important;}` +
      (displayBal
        ? `.balance{font-size:0!important;line-height:0!important;}.balance::before{content:${JSON.stringify(displayBal)}!important;font-family:Roboto,Arial,Helvetica,sans-serif!important;font-size:${compactTrig ? "11px" : "14px"}!important;line-height:${compactTrig ? "1" : "1.2"}!important;font-weight:700!important;color:${compactTrig ? "#ffffff" : "var(--color-black)"}!important;letter-spacing:${compactTrig ? "0.02em" : "0"}!important;white-space:nowrap!important;display:inline-block!important;}`
        : "") +
      `svg.icon{background:center/contain no-repeat url("${iconUrl}")!important;}svg.icon use{opacity:0!important;}` +
      `.limit{display:none!important;}`;

    const triggerRoots = getTriggerRoots();
    triggerRoots.forEach((r) => __applyAdoptedCss(r, triggerCss));
    renderFixedTriggerOverlay(triggerRoots.length > 0, liveText, displayBal, iconUrl);
    syncFixedDropdownOverlays(triggerRoots.length > 0, displayBal);

    __getShadowEntries("qx-usermenu-account-option").forEach(({ host, root }) => {
      const link = host.closest("a");
      const isDemoOpt = /demo/i.test(link?.getAttribute("href") || "");
      __applyAdoptedCss(
        root,
        isDemoOpt
          ? `.indicator{transform:scale(0)!important;opacity:0!important;}`
          : `.indicator{transform:scale(1)!important;opacity:1!important;background-color:#fff!important;}`,
      );
    });

    const customDemoRaw = (CONFIG.customDemoDisplay || "").toString().trim();
    const demoDisplay = customDemoRaw ? (customDemoRaw.startsWith("$") ? customDemoRaw : `$${customDemoRaw}`) : "";
    __getShadowEntries("qx-protected-text").forEach(({ host, root }) => {
      const raw = __readShadowPlainText(root);
      if (!raw) return;
      let next = "";
      if (/^(standard|pro|vip):?$/i.test(raw)) next = level.name.toLowerCase();
      else if (/^\+\d+%\s*profit$/i.test(raw)) next = level.profit;
      else if (/^[\d.,\s$€£₹+-]+$/.test(raw)) {
        const kind = getRowAccountKind(host);
        const isDemoRow = kind === "demo";
        const isLiveRow = kind === "live";
        if (isLiveRow && displayBal) next = displayBal;
        else if (isDemoRow && demoDisplay) next = demoDisplay;
        else if (isDemoRow && !demoDisplay) {
          __clearAdoptedCss(root);
          return;
        }
      }
      if (!next) {
        __clearAdoptedCss(root);
        return;
      }
      let fs = "14px", fw = "inherit", col = "inherit";
      try {
        const cs = getComputedStyle(host);
        if (cs.fontSize && cs.fontSize !== "0px") fs = cs.fontSize;
        if (cs.fontWeight) fw = cs.fontWeight;
        if (cs.color) col = cs.color;
      } catch (e) {}
      __applyAdoptedCss(
        root,
        `span{font-size:0!important;line-height:0!important;}span::before{content:${JSON.stringify(next)}!important;font-size:${fs}!important;font-weight:${fw}!important;color:${col}!important;line-height:1.25!important;display:inline!important;}`,
      );
    });

    __getShadowEntries("qx-protected-icon").forEach(({ root }) => {
      __applyAdoptedCss(
        root,
        `svg.icon{background:center/contain no-repeat url("${iconUrl}")!important;}svg.icon use{opacity:0!important;}`,
      );
    });
  }

  // --- Balance caching (survives page reload) ---
  // Every time a valid balance is read from the DOM, cache it.
  // On reload, if the DOM isn't rendered yet, return the cached value.
  function _cacheBalance(bal, allowZero) {
    if (!bal || typeof bal.num !== "number" || isNaN(bal.num)) return;
    if (bal.num < 0 || (!allowZero && bal.num <= 0)) return;
    try { localStorage.setItem("qx_live_bal_cache", JSON.stringify({ t: bal.text, n: bal.num, ts: Date.now() })); } catch (_) {}
  }
  function _getCachedBalance() {
    try {
      var raw = localStorage.getItem("qx_live_bal_cache");
      if (raw) {
        var c = JSON.parse(raw);
        if (c && typeof c.n === "number" && !isNaN(c.n) && c.n >= 0 && (Date.now() - (c.ts || 0)) < 86400000 * 30) return { text: c.t, num: c.n };
      }
    } catch (_) {}
    return null;
  }

  let __qxReduxStoreCache = null;
  let __qxReduxLastScan = 0;
  function _getQxReduxStore() {
    if (__qxReduxStoreCache && typeof __qxReduxStoreCache.getState === "function") {
      return __qxReduxStoreCache;
    }
    const now = Date.now();
    if (now - __qxReduxLastScan < 2000) return null;
    __qxReduxLastScan = now;
    try {
      const root =
        document.getElementById("root") ||
        document.querySelector("#app, [data-reactroot]") ||
        (document.body && document.body.firstElementChild);
      if (!root) return null;
      const rk = Object.getOwnPropertyNames(root).find(
        (k) => k.startsWith("__reactContainer") || k.startsWith("__reactFiber"),
      );
      if (!rk) return null;
      const stack = [root[rk]];
      const seen = new Set();
      let steps = 0;
      while (stack.length && steps < 600) {
        const n = stack.pop();
        if (!n || seen.has(n)) continue;
        seen.add(n);
        steps++;
        const p = n.memoizedProps;
        if (p && p.store && typeof p.store.getState === "function") {
          __qxReduxStoreCache = p.store;
          return p.store;
        }
        const v = p && p.value;
        if (v && v.store && typeof v.store.getState === "function") {
          __qxReduxStoreCache = v.store;
          return v.store;
        }
        if (n.child) stack.push(n.child);
        if (n.sibling) stack.push(n.sibling);
      }
    } catch (_) {}
    return null;
  }

  let __qxGuardSingletonCache = null;
  let __qxGuardLastScan = 0;
  function _getQxGuardSingleton() {
    if (__qxGuardSingletonCache && typeof __qxGuardSingletonCache.getSnapshot === "function") {
      return __qxGuardSingletonCache;
    }
    const now = Date.now();
    if (now - __qxGuardLastScan < 2000) return null;
    __qxGuardLastScan = now;
    try {
      const req = _getWebpackRequire();
      if (!req || !req.m) return null;
      for (const [id, fn] of Object.entries(req.m)) {
        const s = String(fn);
        if (s.includes("#restoreLocation") && s.includes("#scheduleLocationCheck")) {
          const exp = req(Number(id));
          for (const v of Object.values(exp || {})) {
            if (v && typeof v === "object" && typeof v.getSnapshot === "function" && typeof v.subscribe === "function") {
              __qxGuardSingletonCache = v;
              return v;
            }
          }
        }
      }
    } catch (_) {}
    return null;
  }

  function _formatCurrencyBalance(num, currencySym) {
    const sym = typeof currencySym === "string" && currencySym.trim() ? currencySym.trim() : "$";
    return (
      sym +
      Number(num).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }

  function _isLiveDemoActive() {
    try {
      const guard = _getQxGuardSingleton();
      if (guard) {
        const snap = guard.getSnapshot();
        if (snap && (snap.kind === "demo" || snap.activeAccount === "demo")) return true;
        if (snap && (snap.kind === "live" || snap.activeAccount === "live")) return false;
      }
      const store = _getQxReduxStore();
      if (store) {
        const g = store.getState()?.global;
        if (g && typeof g.isDemo === "boolean") return g.isDemo;
      }
      if (/\/demo(-trade)?(\/|$|\?)/i.test(window.location.pathname)) return true;
      if (window.settings && typeof window.settings.isDemo !== "undefined") return Boolean(window.settings.isDemo);
    } catch (_) {}
    return false;
  }

  let __qxLastReduxDealsCount = -1;
  function syncRecordedTradesFromRedux(force) {
    try {
      const store = _getQxReduxStore();
      if (!store) return 0;
      const st = store.getState();
      const deals = st && st.deals;
      const closedIds = deals && Array.isArray(deals.closedIds) ? deals.closedIds : null;
      const closedById = deals && deals.closedById && typeof deals.closedById === "object" ? deals.closedById : null;
      if (!closedIds || !closedById || !closedIds.length) return 0;
      if (!force && closedIds.length === __qxLastReduxDealsCount) return 0;
      __qxLastReduxDealsCount = closedIds.length;
      const key = "hk_recorded_trades";
      let list = [];
      try {
        const parsed = JSON.parse(localStorage.getItem(key) || "[]");
        if (Array.isArray(parsed)) list = parsed;
      } catch (_) {}
      const seenIds = new Set(list.map((t) => t && t.id).filter(Boolean));
      let added = 0;
      for (const id of closedIds) {
        const d = closedById[id];
        if (!d || typeof d !== "object") continue;
        const dealId = d.id || id;
        if (!dealId || seenIds.has(dealId)) continue;
        const amount = Number(d.amount != null ? d.amount : d.sum);
        const profit = Number(d.profit != null ? d.profit : d.winAmount);
        if (!Number.isFinite(amount) || amount <= 0 || !Number.isFinite(profit)) continue;
        const rawTs = d.closeTimestamp || d.openTimestamp;
        const ts = rawTs ? Number(rawTs) * (Number(rawTs) < 1e12 ? 1000 : 1) : Date.now();
        list.push({
          id: String(dealId),
          asset: String(d.asset || d.symbol || "EURUSD_otc"),
          amount,
          profit,
          isWin: profit > 0,
          ts,
        });
        seenIds.add(dealId);
        added++;
      }
      if (added > 0) {
        if (list.length > 500) list.splice(0, list.length - 500);
        localStorage.setItem(key, JSON.stringify(list));
      }
      return added;
    } catch (_) {
      return 0;
    }
  }

  function _readReduxBalance() {
    try {
      // 1) Primary live source: Quotex guard singleton (real-time push on every Buy/Sell & settlement)
      const guard = _getQxGuardSingleton();
      if (guard) {
        const snap = guard.getSnapshot();
        if (snap && typeof snap === "object") {
          const onDemo = snap.kind === "demo" || snap.activeAccount === "demo";
          // During Live->Demo SPA recovery (__qxSwitchingToDemo) or when Live has $0 while Demo has balance,
          // prefer demoBalance so the header never flashes $0.00 while recovery switches sessions.
          const useDemoBal = onDemo || (__qxSwitchingToDemo && snap.demoBalance != null && Number(snap.demoBalance) > 0);
          const rawVal = useDemoBal && snap.demoBalance != null ? snap.demoBalance : snap.balance;
          const num = Number(rawVal);
          if (Number.isFinite(num) && num >= 0 && !isPencilSettling(num)) {
            return { text: _formatCurrencyBalance(num, snap.currency), num, isDemo: Boolean(useDemoBal) };
          }
        }
      }
      // 2) Secondary live source: React Redux store (global.demoBalance / global.balance)
      const store = _getQxReduxStore();
      if (store) {
        const st = store.getState();
        const g = st && st.global;
        if (g && typeof g === "object") {
          const onDemo = _isLiveDemoActive() || (__qxSwitchingToDemo && g.demoBalance != null && Number(g.demoBalance) > 0);
          const rawVal = onDemo && g.demoBalance != null ? g.demoBalance : g.balance;
          const num = Number(rawVal);
          if (Number.isFinite(num) && num >= 0 && !isPencilSettling(num)) {
            return { text: _formatCurrencyBalance(num, g.currency), num, isDemo: onDemo };
          }
        }
      }
      // 3) Static SSR fallback ONLY if neither live source nor cached balance is available
      //    (prevents flickering back to initial SSR 10000 after Buy/Sell trades!)
      if (!_getCachedBalance()) {
        const ws = window.settings;
        if (ws && typeof ws === "object") {
          const onDemo = _isLiveDemoActive() || Boolean(__qxSwitchingToDemo);
          const rawVal = onDemo && ws.demoBalance != null ? ws.demoBalance : ws.liveBalance;
          const num = Number(rawVal);
          if (Number.isFinite(num) && num >= 0 && !isPencilSettling(num)) {
            return { text: _formatCurrencyBalance(num, "$"), num, isDemo: onDemo };
          }
        }
      }
    } catch (_) {}
    return null;
  }

  let __qxLivePushScheduled = false;
  let __qxLastPushBalNum = null;
  function _scheduleLiveBalanceUiSync(num) {
    if (typeof num === "number" && Number.isFinite(num)) {
      if (__qxLastPushBalNum !== null && Math.abs(num - __qxLastPushBalNum) < 0.001) return;
      __qxLastPushBalNum = num;
    }
    if (__qxLivePushScheduled) return;
    __qxLivePushScheduled = true;
    const flush = () => {
      __qxLivePushScheduled = false;
      try {
        fixUsermenuTrigger();
        syncBalanceAndLevel();
      } catch (_) {}
    };
    if (typeof queueMicrotask === "function") queueMicrotask(flush);
    else setTimeout(flush, 0);
  }

  function installLiveStateSubscribers() {
    try {
      const guard = _getQxGuardSingleton();
      if (guard && !window.__qxGuardSubInstalled) {
        window.__qxGuardSubInstalled = true;
        guard.subscribe((snap) => {
          try {
            const s = snap && typeof snap === "object" ? snap : guard.getSnapshot();
            if (!s || typeof s !== "object") return;
            const onDemo = s.kind === "demo" || s.activeAccount === "demo";
            // If session ever drops to Live on a trade page outside an active switch, auto-recover to Demo
            if (!onDemo && (s.kind === "live" || s.activeAccount === "live") && !__qxSwitchingToDemo) {
              if (typeof ensureDemoSessionActive === "function") {
                setTimeout(() => ensureDemoSessionActive(false), 60);
              }
            }
            const useDemoBal = onDemo || (__qxSwitchingToDemo && s.demoBalance != null && Number(s.demoBalance) > 0);
            const num = Number(useDemoBal && s.demoBalance != null ? s.demoBalance : s.balance);
            if (!Number.isFinite(num) || num < 0 || isPencilSettling(num)) return;
            const text = _formatCurrencyBalance(num, s.currency);
            __realTriggerBal = text;
            _cacheBalance({ text, num }, Boolean(useDemoBal));
            _scheduleLiveBalanceUiSync(num);
          } catch (_) {}
        });
      }
      const store = _getQxReduxStore();
      if (store && typeof store.subscribe === "function" && !window.__qxReduxSubInstalled) {
        window.__qxReduxSubInstalled = true;
        store.subscribe(() => {
          try {
            const st = store.getState();
            const deals = st && st.deals;
            if (deals && Array.isArray(deals.closedIds) && deals.closedIds.length !== __qxLastReduxDealsCount) {
              if (syncRecordedTradesFromRedux(false) > 0) fixBrokerAnalytics();
            }
            const g = st && st.global;
            if (!g || typeof g !== "object") return;
            const onDemo = _isLiveDemoActive();
            const useDemoBal = onDemo || (__qxSwitchingToDemo && g.demoBalance != null && Number(g.demoBalance) > 0);
            const num = Number(useDemoBal && g.demoBalance != null ? g.demoBalance : g.balance);
            if (!Number.isFinite(num) || num < 0 || isPencilSettling(num)) return;
            if (__qxLastPushBalNum !== null && Math.abs(num - __qxLastPushBalNum) < 0.001) return;
            const text = _formatCurrencyBalance(num, g.currency);
            __realTriggerBal = text;
            _cacheBalance({ text, num }, Boolean(useDemoBal));
            _scheduleLiveBalanceUiSync(num);
          } catch (_) {}
        });
      }
    } catch (_) {}
  }

  function getLiveBalance() {
    if (CONFIG.customDisplayBalance) {
      const cn = parseFloat(String(CONFIG.customDisplayBalance).replace(/[$,\s]/g, ""));
      if (!isNaN(cn) && cn >= 0) return { text: CONFIG.customDisplayBalance, num: cn };
    }
    const tb = readTriggerBalance();
    if (tb && tb.num >= 0) { _cacheBalance(tb); return tb; }
    for (const sel of [
      ".Zt1hG",
      ".pVBHU",
      ".ti56_",
      ".---react-features-Usermenu-styles-module__infoBalance--pVBHU",
      ".usermenu__info-balance.js-balance-visible-usermenu",
    ]) {
      const el = document.querySelector(sel);
      if (el) {
        const n = parseFloat(el.textContent.replace(/[$,\s]/g, ""));
        if (!isNaN(n) && n >= 0) { const r = { text: el.textContent.trim(), num: n }; _cacheBalance(r); return r; }
      }
    }
    const allBal = document.querySelectorAll(".balance__value");
    for (let i = 2; i >= 0; i--) {
      if (allBal[i]) {
        const n = parseFloat(allBal[i].textContent.replace(/[$,\s]/g, ""));
        if (!isNaN(n) && n >= 0) { const r = { text: allBal[i].textContent.trim(), num: n }; _cacheBalance(r); return r; }
      }
    }
    // Post-load bookmarklet mode (closed shadow root not captured): read live Redux store / window.settings
    const rb = _readReduxBalance();
    if (rb && rb.num >= 0) { _cacheBalance(rb, rb.isDemo); return { text: rb.text, num: rb.num }; }
    // DOM not ready yet (reload / SPA navigation) — return cached balance
    return _getCachedBalance();
  }

  // Dynamic PNL - balance vs baseBalance
  function getDynamicPNL() {
    const bal = getLiveBalance();
    if (!bal) return { text: "$0.00", color: "" };
    const diff = bal.num - CONFIG.baseBalance;
    if (diff === 0) return { text: "$0.00", color: "" };
    if (diff > 0) return { text: `+$${diff.toFixed(2)}`, color: "#4ade80" }; // green
    return { text: `-$${Math.abs(diff).toFixed(2)}`, color: "#f87171" }; // red
  }

  function getLeaderboardProfit() {
    const bal = getLiveBalance();
    if (!bal) return 0;
    return Math.max(0, bal.num - CONFIG.baseBalance);
  }

  function getLevelData(bal) {
    if (bal < 5000)
      return {
        href: "/profile/images/spritemap.svg#icon-profile-level-standart",
        name: "STANDARD:",
        profit: "+0% profit",
      };
    if (bal < 10000)
      return { href: "/profile/images/spritemap.svg#icon-profile-level-pro", name: "PRO:", profit: "+2% profit" };
    return { href: "/profile/images/spritemap.svg#icon-profile-level-vip", name: "VIP:", profit: "+4% profit" };
  }

  // Naya account-level badge (.Xun17) — balance ke hisaab se level + profit %
  function fixLevelBadge() {
    const bal = getLiveBalance();
    if (!bal) return;
    const level = getLevelData(bal.num);
    const nameTxt = level.name.toLowerCase();
    document.querySelectorAll(".Xun17").forEach((badge) => {
      const nameEl = badge.querySelector(".qjGlZ");
      if (nameEl && nameEl.textContent.trim().toLowerCase() !== nameTxt) nameEl.textContent = nameTxt;
      const pctEl = badge.querySelector(".VgpLl");
      if (pctEl && pctEl.textContent.trim() !== level.profit) pctEl.textContent = level.profit;
      const use = badge.querySelector(".nKm6H use");
      if (use) {
        if (use.getAttribute("xlink:href") !== level.href) use.setAttribute("xlink:href", level.href);
        if (use.getAttribute("href") !== level.href) use.setAttribute("href", level.href);
      }
    });
  }

  function syncBalanceAndLevel() {
    const bal = getLiveBalance();
    if (!bal) return;
    const liveClean = bal.text.replace("$", "") + "$";
    const level = getLevelData(bal.num);
    const svgHTML = `<svg class="icon-profile-level-standart"><use xlink:href="${level.href}"></use></svg>`;

    [
      ".Zt1hG",
      ".pVBHU",
      ".ti56_",
      ".---react-features-Usermenu-styles-module__infoBalance--pVBHU",
      ".usermenu__info-balance.js-balance-visible-usermenu",
      ".usermenu__select-balance.js-balance-visible-usermenu",
      ".---react-features-Usermenu-Dropdown-styles-module__selectBalance--IfQIW",
    ].forEach((sel) =>
      document.querySelectorAll(sel).forEach((el) => {
        el.textContent = CONFIG.customDisplayBalance || bal.text;
      }),
    );

    document.querySelectorAll(".balance__value").forEach((el) => (el.textContent = liveClean));
    document.querySelectorAll(".balance-list__value").forEach((el, i) => {
      if (i < 2) el.textContent = liveClean;
    });

    document.querySelectorAll(".analytics__profile-label").forEach((el) => {
      const v = el.parentElement.querySelector(".analytics__profile-value");
      if (!v) return;
      if (el.textContent.trim() === "In the account") v.textContent = bal.text;
      if (el.textContent.trim() === "In the demo") v.textContent = CONFIG.customDemoDisplay || __readDemoRowNativeBalance() || ("$" + CONFIG.customDemoBalance);
    });

    document.querySelectorAll("use").forEach((el) => {
      const h = el.getAttribute("xlink:href") || el.getAttribute("href") || "";
      if (h.includes("icon-academic") || (h.includes("icon-profile-level") && !h.includes(level.href.split("#")[1]))) {
        el.setAttribute("xlink:href", level.href);
        el.setAttribute("href", level.href);
      }
    });
    document.querySelectorAll("svg.icon-academic").forEach((svg) => {
      svg.classList.remove("icon-academic");
      svg.classList.add("icon-profile-level-standart");
    });

    const lI = document.getElementsByClassName(
      "---react-features-Usermenu-Dropdown-styles-module__levelIcon--lmj_k",
    )[0];
    if (lI) lI.innerHTML = svgHTML;
    const lN = document.getElementsByClassName(
      "---react-features-Usermenu-Dropdown-styles-module__levelName--wFviC",
    )[0];
    if (lN) lN.innerHTML = level.name;
    const lP = document.getElementsByClassName(
      "---react-features-Usermenu-Dropdown-styles-module__levelProfit--UkDJi",
    )[0];
    if (lP) lP.innerHTML = level.profit;
    document.querySelectorAll("[class*='levelIcon']").forEach((el) => (el.innerHTML = svgHTML));
  }

  let __qxLeaderboardTarget = null;
  let __qxLeaderboardSignature = "";
  let __qxLeaderboardTimer = 0;
  // null means the broker's own no-logo avatar has not been seen yet.
  // An empty string is still a valid baseline when the broker draws it with CSS.
  let __qxOwnAvatarMarkup = null;
  const __qxDefaultAvatarMarkup =
    '<svg viewBox="0 0 24 24" data-qx-default-avatar="1" aria-label="Default profile avatar" style="width:100%;height:100%;display:block;"><circle cx="12" cy="12" r="12" fill="#d1e9ff"/><circle cx="12" cy="9" r="3.6" fill="#0d87f4"/><path d="M5.5 18.8c.9-3.1 3.4-4.8 6.5-4.8s5.6 1.7 6.5 4.8A9.8 9.8 0 0 1 12 21.8a9.8 9.8 0 0 1-6.5-3Z" fill="#0d87f4"/></svg>';

  function getLbDisplayName() {
    return String(CONFIG.lname || "").trim().toUpperCase();
  }

  function findLeaderboardPositionRow() {
    const legacy = document.querySelector("._AsZl, .nIyF9, .C93Is, .mTXca, .rd7gk, .c_7BP");
    if (legacy) return legacy;
    const scope = document.querySelector(".app__sidepanel") || document.body;
    if (!scope) return null;
    for (const el of scope.querySelectorAll("div, span")) {
      if (el.children.length === 0 && /^your\s+position:?$/i.test((el.textContent || "").trim())) {
        return el.parentElement || el;
      }
    }
    return null;
  }
  function findLeaderboardOwnCard() {
    const pos = findLeaderboardPositionRow();
    if (pos?.parentElement) return pos.parentElement;
    return document.querySelector(".aLCGb, .CcuUj, .tsrWG, .KmajE, .JGDMG, .Y2zC4, .yOvLk, .egHS4");
  }
  function findLeaderboardRoot() {
    const card = findLeaderboardOwnCard();
    if (card) {
      let cur = card.parentElement;
      while (cur && cur !== document.body) {
        if (cur.parentElement?.classList?.contains("app__sidepanel")) return cur;
        if (cur.querySelectorAll && Array.from(cur.querySelectorAll("use")).filter((u) => /flag-/i.test(u.getAttribute("href") || u.getAttribute("xlink:href") || "")).length >= 5) return cur;
        cur = cur.parentElement;
      }
    }
    return document.querySelector(".KV_QN, .qYq8r, .dTe77, .ooXr5, .M4l1G");
  }
  function findLeaderboardRankedRows() {
    const legacy = document.querySelectorAll(".BtBRV, .NrI3s, .nLadc, .LHysD, .hS9FZ, .CYmPX");
    if (legacy.length) return Array.from(legacy);
    const root = findLeaderboardRoot();
    if (!root) return [];
    const ownCard = findLeaderboardOwnCard();
    for (const box of root.querySelectorAll("div, ul")) {
      if (ownCard && ownCard.contains(box)) continue;
      if (box.children.length >= 5) {
        const kids = Array.from(box.children).filter(
          (c) =>
            c.nodeType === 1 &&
            (!ownCard || !c.contains(ownCard)) &&
            /\$[\d,]+\.\d{2}/.test(c.textContent || "") &&
            Array.from(c.querySelectorAll("use")).some((u) => /flag-/i.test(u.getAttribute("href") || u.getAttribute("xlink:href") || ""))
        );
        if (kids.length >= 5) return kids;
      }
    }
    return [];
  }
  function findLbRowMoneyEl(row) {
    if (!row) return null;
    const known = row.querySelector(".njZpb, .cXwkj, .xYSJJ, .nGlol, .lfMb8, .c7a6Z, .YSwVR, .c4T7U, .Szx_H, ._eC6a, .ePgNa.iXGFm, .ePgNa, .ord28");
    if (known) return known;
    const leaves = Array.from(row.querySelectorAll("div, span, b")).filter(
      (el) => el.children.length === 0 && /^[+-]?\$[\d,]+\.\d{2}\+?$|^\d[\d,.]*\$$/.test((el.textContent || "").trim())
    );
    return leaves[leaves.length - 1] || null;
  }
  function findLbRowNameEl(row) {
    if (!row) return null;
    const known = row.querySelector(".qLSH2, .UXQdF, .Dsbpf, .S8HAy, .Wr4h9, .hKWVz");
    if (known) return known;
    const p = row.querySelector("p");
    if (p) return p;
    const candidates = Array.from(row.querySelectorAll("div, span")).filter((el) => {
      if (el.children.length > 0) return false;
      const t = (el.textContent || "").trim();
      if (!t || /^\d{1,3}$/.test(t) || /^[+-]?\$[\d,]+\.\d{2}\+?$/.test(t) || /^\d[\d,.]*\$$/.test(t)) return false;
      return true;
    });
    return candidates[0] || null;
  }
  function findLbTooltipCard() {
    const known = document.querySelector(".IF9zK, .Qdj2N, .o9uRM, .cRgFr, .wVsuN, .lH01n");
    if (known) return known;
    const root = findLeaderboardRoot() || document.querySelector(".app__sidepanel") || document.body;
    if (!root) return null;
    for (const el of root.querySelectorAll("div")) {
      if (el.children.length === 0 && /^trades\s+count$/i.test((el.textContent || "").trim())) {
        let cur = el.parentElement;
        while (cur && cur !== root && cur !== document.body) {
          if (cur.querySelector("p") && /profitable\s+trades/i.test(cur.textContent || "")) return cur;
          cur = cur.parentElement;
        }
      }
    }
    return null;
  }

  function findLeaderboardAvatar(root) {
    if (!root) return null;
    const direct = root.querySelector(".o4tys, .HrotA, .UwLRi, .kjqWi, .ZhL0l, .f0Dru, .KQDK2, .eivoc, .xwmrB, .rlgiA, .CCT57, .qD3EX, .bCjpw + .spCR5 .HPYiu .QyASJ, .HPYiu .QyASJ, .QyASJ, [class*='avatar' i]");
    if (direct) return direct;
    const media = root.querySelector('img[alt="avatar"], svg.icon-avatar-default');
    if (media?.parentElement) return media.parentElement;
    const name = findLbRowNameEl(root);
    const candidates = Array.from(root.querySelectorAll("div,span")).filter((el) => {
      if (el === name || el.contains(name)) return false;
      if (el.closest(".ViD00, .UlyeI, .w1LhF, .h_0qN, .SOXTe, .HPYiu, .R9WVO") || Array.from(el.querySelectorAll("use")).some((u) => /flag-/i.test(u.getAttribute("href") || u.getAttribute("xlink:href") || ""))) return false;
      if (!el.querySelector("img,svg") && !/avatar|profile|userpic|picture/i.test(el.className || "")) return false;
      const rect = el.getBoundingClientRect();
      return rect.width >= 18 && rect.width <= 64 && rect.height >= 18 && rect.height <= 64;
    });
    return candidates.sort((a, b) => a.querySelectorAll("*").length - b.querySelectorAll("*").length)[0] || null;
  }

  function findOwnLeaderboardRow() {
    const ownCard = findLeaderboardOwnCard();
    if (!ownCard) return null;
    const known = ownCard.querySelector(".EaUMS, ._wVUB, .OgbCM, .w7rvM, .JI_Kk, .Bsca8:not(.CYmPX)");
    if (known) return known;
    const pos = findLeaderboardPositionRow();
    for (const ch of ownCard.children) {
      if (ch === pos || ch.contains(pos)) continue;
      if (Array.from(ch.querySelectorAll("use")).some((u) => /flag-/i.test(u.getAttribute("href") || u.getAttribute("xlink:href") || "")) && findLbRowMoneyEl(ch)) {
        return ch;
      }
    }
    return null;
  }

  function parseLbMoney(t) {
    return parseFloat(String(t || "").replace(/[$,+\s]/g, "")) || 0;
  }

  // True when the broker re-rendered our modified row (our name no longer there)
  function lbRowIsStale(row) {
    const name = findLbRowNameEl(row);
    return !name || name.dataset.qxLbOriginalName === undefined || name.textContent !== getLbDisplayName();
  }

  // Drop saved originals without writing old markup back (row now holds someone else's data)
  function forgetLeaderboardRow(row) {
    if (!row) return;
    row.querySelectorAll("[data-qx-lb-original-name],[data-qx-lb-original-profit],[data-qx-av-original],[data-qx-lb-original-flag]").forEach((el) => {
      delete el.dataset.qxLbOriginalName;
      delete el.dataset.qxLbOriginalProfit;
      delete el.dataset.qxLbOriginalColor;
      delete el.dataset.qxLbOriginalWeight;
      delete el.dataset.qxAvOriginal;
      delete el.dataset.qxAppliedAvatar;
      delete el.dataset.qxLbOriginalFlag;
    });
    delete row.dataset.qxMine;
  }

  // Live profit of a row; only our own modified row uses its saved original value
  function readLeaderboardProfit(row) {
    if (!row) return 0;
    const amount = findLbRowMoneyEl(row);
    if (!amount) return 0;
    if (row === __qxLeaderboardTarget && amount.dataset.qxLbOriginalProfit !== undefined && !lbRowIsStale(row)) {
      return parseLbMoney(amount.dataset.qxLbOriginalProfit);
    }
    return parseLbMoney(amount.textContent);
  }

  function applyFlagIn(root) {
    if (!root || !CONFIG.flagCode) return;
    const code = CONFIG.flagCode;
    root.querySelectorAll("svg").forEach((svg) => {
      const use = svg.querySelector("use");
      const href = use ? use.getAttribute("href") || use.getAttribute("xlink:href") || "" : "";
      const cls = svg.getAttribute("class") || "";
      if (!/flag-/i.test(href + " " + cls)) return;
      if (href.endsWith("#" + code) && cls.includes(code)) return;
      svg.setAttribute("class", cls.replace(/\bflag-[a-z]{2}\b/gi, "").trim() + " " + code);
      svg.setAttribute("aria-label", "Flag " + code.replace("flag-", "").toUpperCase());
      if (use) {
        const base = (href.split("#")[0] || "/profile/images/flags.svg");
        use.setAttribute("href", `${base}#${code}`);
        use.setAttribute("xlink:href", `${base}#${code}`);
      }
    });
    root.querySelectorAll("img[src*='flag'],img[alt*='flag' i]").forEach((img) => {
      const cc = code.replace("flag-", "");
      const next = img.src.replace(/([\/_-])[a-z]{2}(\.(svg|png|webp))/i, `$1${cc}$2`);
      if (next !== img.src) img.src = next;
    });
  }

  function scheduleLeaderboardRefresh(delay = 60) {
    clearTimeout(__qxLeaderboardTimer);
    __qxLeaderboardTimer = setTimeout(() => {
      __qxLeaderboardTimer = 0;
      fixLeaderboardBeforePaint();
    }, delay);
  }

  // Run during the broker's own DOM mutation microtask, before the next paint.
  // This prevents the original profile name flashing before the configured name.
  let __qxLeaderboardApplying = false;
  function fixLeaderboardBeforePaint() {
    if (__qxLeaderboardApplying) return;
    __qxLeaderboardApplying = true;
    try {
      fixLeaderboard();
    } finally {
      // Keep the guard up through the current microtask turn so MutationObserver
      // callbacks triggered by our own writes do not re-enter fixLeaderboard().
      queueMicrotask(() => {
        __qxLeaderboardApplying = false;
      });
    }
  }

  function restoreLeaderboardRow(row) {
    if (!row) return;
    if (!row.isConnected || lbRowIsStale(row)) return forgetLeaderboardRow(row);
    const name = findLbRowNameEl(row);
    if (name?.dataset.qxLbOriginalName !== undefined) {
      name.textContent = name.dataset.qxLbOriginalName;
      delete name.dataset.qxLbOriginalName;
    }
    const amount = findLbRowMoneyEl(row);
    if (amount?.dataset.qxLbOriginalProfit !== undefined) {
      amount.textContent = amount.dataset.qxLbOriginalProfit;
      amount.style.color = amount.dataset.qxLbOriginalColor || "";
      amount.style.fontWeight = amount.dataset.qxLbOriginalWeight || "";
      delete amount.dataset.qxLbOriginalProfit;
      delete amount.dataset.qxLbOriginalColor;
      delete amount.dataset.qxLbOriginalWeight;
    }
    const avatar = findLeaderboardAvatar(row);
    if (avatar?.dataset.qxAvOriginal !== undefined) {
      avatar.innerHTML = avatar.dataset.qxAvOriginal;
      delete avatar.dataset.qxAvOriginal;
      delete avatar.dataset.qxAppliedAvatar;
    }
    const flagWrap = row.querySelector(".ViD00, .UlyeI, .w1LhF, .h_0qN, .SOXTe, .HPYiu") || Array.from(row.querySelectorAll("use")).find((u) => /flag-/i.test(u.getAttribute("href") || u.getAttribute("xlink:href") || ""))?.closest("div");
    if (flagWrap?.dataset.qxLbOriginalFlag !== undefined) {
      flagWrap.innerHTML = flagWrap.dataset.qxLbOriginalFlag;
      delete flagWrap.dataset.qxLbOriginalFlag;
    }
    delete row.dataset.qxMine;
  }

  // .JPftH sidebar summary: the profile name shown there also follows the
  // leaderboard name set in the panel (same as the ranked row and tooltip).
  function fixSidebarSummaryName(myRow, pnlEl) {
    const lbNameUpper = getLbDisplayName();
    document.querySelectorAll(".aLCGb .m7793 p, .CcuUj .m7793 p, .tsrWG .YCfkJ p, .yOvLk .qS7lJ p, .egHS4 .Bsca8:not(.CYmPX) .d6ijp p, .egHS4 .d6ijp p").forEach((p) => {
      if (p.textContent !== lbNameUpper) p.textContent = lbNameUpper;
    });
    const summary = (myRow && myRow.closest(".JPftH")) || document.querySelector(".JPftH");
    if (!summary || !summary.childElementCount) return;
    let nameEl = summary.querySelector(".Wr4h9, .hKWVz");
    if (!nameEl) {
      const candidates = Array.from(summary.querySelectorAll("span, div, p")).filter((el) => {
        if (el.dataset?.qxLbSummaryName !== undefined || el.dataset?.qxLbOriginalName !== undefined) return false;
        if (el.closest("button, a, .HPYiu, .Xun17, [class*='badge' i], [class*='level' i], #__qx_")) return false;
        if (pnlEl && (el === pnlEl || pnlEl.contains(el) || el.contains(pnlEl))) return false;
        if (el.querySelector("svg, img, button, a")) return false;
        const txt = (el.textContent || "").trim();
        if (!txt || txt.length < 2 || txt.length > 40) return false;
        if (txt.includes("$") || /\d/.test(txt) || /[%:]/.test(txt)) return false;
        if (/^(live|demo|account|balance|profile|deposit|free|bonus|standard|pro|vip)/i.test(txt)) return false;
        return Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim());
      });
      nameEl = candidates.sort((a, b) => a.querySelectorAll("*").length - b.querySelectorAll("*").length)[0] || null;
    }
    if (!nameEl) return;
    if (nameEl.dataset.qxLbSummaryName === undefined) nameEl.dataset.qxLbSummaryName = nameEl.textContent || "";
    if (nameEl.textContent !== lbNameUpper) nameEl.textContent = lbNameUpper;
  }

  function fixLeaderboard() {
    const pnl = getDynamicPNL();
    const myBal = getLiveBalance();
    const myBalNum = myBal ? myBal.num : 0;
    const myProfit = getLeaderboardProfit();

    // ---- SIDEBAR ROW (user ki apni row - egHS4 container) ----
    let myRow = null;
    myRow = findOwnLeaderboardRow();

    if (myRow) {
      markMyLeaderboardRow(myRow);
      const nameEl = findLbRowNameEl(myRow);
      const lbNameUpper = getLbDisplayName();
      if (nameEl && nameEl.textContent !== lbNameUpper) nameEl.textContent = lbNameUpper;

      const pnlNum = Math.abs(myBalNum - CONFIG.baseBalance);
      const pnlFormatted = pnlNum.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const pnlVal = pnl.color === "#f87171" ? pnlFormatted + "$" : "$" + pnlFormatted;
      const pnlColor = pnl.color === "#4ade80" ? "rgb(15, 175, 89)" : pnl.color === "#f87171" ? "rgb(235, 64, 52)" : "";
      const pnlWeight = pnlColor ? "700" : "";

      const pnlEl = findLbRowMoneyEl(myRow);
      if (pnlEl) {
        if (pnlEl.textContent !== pnlVal) pnlEl.textContent = pnlVal;
        if (pnlEl.style.color !== pnlColor) pnlEl.style.color = pnlColor;
        if (pnlEl.style.fontWeight !== pnlWeight) pnlEl.style.fontWeight = pnlWeight;
      }

      applyFlagIn(myRow);
      applyLeaderboardAvatar(myRow, true);
    }

    // Sidebar summary (.yOvLk / .JPftH) name bhi panel wale leaderboard name ko follow kare
    try { fixSidebarSummaryName(myRow, myRow ? findLbRowMoneyEl(myRow) : null); } catch (e) {}

    // ---- MAIN LEADERBOARD (hash-agnostic structural match) ----
    const allRows = findLeaderboardRankedRows();
    if (!allRows.length) {
      _updatePositionOnly("100+");
      return;
    }

    const rowProfits = Array.from(allRows, readLeaderboardProfit);
    if (__qxLeaderboardTarget && (!__qxLeaderboardTarget.isConnected || lbRowIsStale(__qxLeaderboardTarget))) {
      forgetLeaderboardRow(__qxLeaderboardTarget);
      __qxLeaderboardTarget = null;
      __qxLeaderboardSignature = "";
    }
    const rowNames = Array.from(allRows, (r) => (r === __qxLeaderboardTarget ? "*" : findLbRowNameEl(r)?.textContent || "")).join("|");
    const activeAvatar = __qxLeaderboardTarget ? findLeaderboardAvatar(__qxLeaderboardTarget) : null;
    const avatarReady = CONFIG.leaderboardAvatar
      ? !!activeAvatar?.querySelector("img[data-qx-logo='1']")
      : !!activeAvatar?.querySelector('[data-qx-default-avatar="1"]');
    const lbNameUpper = getLbDisplayName();
    const signature = `${allRows.length}|${myProfit.toFixed(2)}|${rowProfits.join(",")}|${rowNames}|${lbNameUpper}|${CONFIG.flagCode}|${__qxLeaderboardAvatarVersion}|${avatarReady}`;
    if (signature === __qxLeaderboardSignature && __qxLeaderboardTarget?.isConnected) return;
    __qxLeaderboardSignature = signature;

    const lastVisibleProfit = rowProfits[rowProfits.length - 1] || 0;
    if (myBalNum <= 0 || myProfit <= 0 || myProfit < lastVisibleProfit) {
      restoreLeaderboardRow(__qxLeaderboardTarget);
      __qxLeaderboardTarget = null;
      _updatePositionOnly("100+");
      return;
    }

    let targetIdx = allRows.length - 1;
    for (let i = 0; i < rowProfits.length; i++) {
      if (myProfit >= rowProfits[i]) {
        targetIdx = i;
        break;
      }
    }

    const targetRow = allRows[targetIdx];
    if (!targetRow) return;
    if (__qxLeaderboardTarget && __qxLeaderboardTarget !== targetRow) restoreLeaderboardRow(__qxLeaderboardTarget);
    __qxLeaderboardTarget = targetRow;
    targetRow.dataset.qxMine = "1";

    const tName = findLbRowNameEl(targetRow);
    if (tName) {
      if (tName.dataset.qxLbOriginalName === undefined) tName.dataset.qxLbOriginalName = tName.textContent || "";
      if (tName.textContent !== lbNameUpper) tName.textContent = lbNameUpper;
    }

    const flagWrap = targetRow.querySelector(".ViD00, .UlyeI, .w1LhF, .h_0qN, .SOXTe, .HPYiu") || Array.from(targetRow.querySelectorAll("use")).find((u) => /flag-/i.test(u.getAttribute("href") || u.getAttribute("xlink:href") || ""))?.closest("div");
    if (flagWrap) {
      if (flagWrap.dataset.qxLbOriginalFlag === undefined) flagWrap.dataset.qxLbOriginalFlag = flagWrap.innerHTML;
      applyFlagIn(flagWrap);
    }

    const tBal = findLbRowMoneyEl(targetRow);
    if (tBal) {
      if (tBal.dataset.qxLbOriginalProfit === undefined) {
        tBal.dataset.qxLbOriginalProfit = tBal.textContent?.trim() || "$0";
        tBal.dataset.qxLbOriginalColor = tBal.style.color || "";
        tBal.dataset.qxLbOriginalWeight = tBal.style.fontWeight || "";
      }
      // $30,000 se zyada profit = broker wala capped "$30,000.00+" text
      const formatted = myProfit > 30000 ? "30,000.00+" : myProfit.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      tBal.textContent = "$" + formatted;
      tBal.style.color = "rgb(15,175,89)";
      tBal.style.fontWeight = "700";
    }

    applyLeaderboardAvatar(targetRow);

    const myLeaderPos = targetIdx + 1;
    CONFIG.customPosition = String(myLeaderPos);
    _updatePositionOnly(myLeaderPos);
    if (CONFIG.greenLinePct > 0) _updateGreenLine(CONFIG.greenLinePct);
  }

  function markMyLeaderboardRow(row) {
    document.querySelectorAll('[data-qx-mine="1"]').forEach((r) => {
      if (r !== row) delete r.dataset.qxMine;
    });
    if (row && row.dataset.qxMine !== "1") row.dataset.qxMine = "1";
  }

  function formatLbMoney(v) {
    const n = parseFloat(String(v).replace(/[$,\s]/g, ""));
    if (isNaN(n)) return String(v);
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatLbCount(v) {
    const n = parseFloat(String(v).replace(/[,\s]/g, ""));
    return isNaN(n) ? String(v) : Math.round(n).toLocaleString("en-US");
  }

  // Re-entrancy guard — prevents the observer's own DOM writes from
  // triggering a second call to fixLeaderboardTooltip
  let _tooltipApplying = false;

  // Applies the configured stats/logo to the broker hover card (.lH01n) — only for our own row
  function fixLeaderboardTooltip() {
    if (_tooltipApplying) return;
    _tooltipApplying = true;
    try {
    const card = findLbTooltipCard();
    if (!card) return;
    const isMineHover = Boolean(window.__qxHoverMine) ||
      Boolean(document.querySelector('.BtBRV.UZ8oi[data-qx-mine="1"], .BtBRV:hover[data-qx-mine="1"], .aLCGb:hover[data-qx-mine="1"], .EaUMS:hover[data-qx-mine="1"], .NrI3s.mCTk1[data-qx-mine="1"], .NrI3s:hover[data-qx-mine="1"], ._wVUB:hover[data-qx-mine="1"]'));
    if (!isMineHover) {
      const avOld = card.querySelector(".HrotA, .kjqWi, .f0Dru, .xwmrB, .qD3EX, .WIZBd") || findLeaderboardAvatar(card);
      if (avOld && avOld.dataset.qxAvOriginal !== undefined) {
        avOld.innerHTML = avOld.dataset.qxAvOriginal;
        delete avOld.dataset.qxAvOriginal;
        delete avOld.dataset.qxAppliedAvatar;
      }
      return;
    }
    const lbNameUpper = getLbDisplayName();
    const nameP = card.querySelector(".crtOq p, .rSBWd p, .RuI05 p, .OnPzG p, .FeT66 p, .CbMCx p, p");
    if (nameP && nameP.textContent !== lbNameUpper) nameP.textContent = lbNameUpper;
    const countryEl = card.querySelector(".sYfaK, .mgSEh, .jPadF, .aA60K, .tWzBK, .B5Vqs") || nameP?.parentElement?.previousElementSibling || null;
    const countryName = getLeaderboardCountry();
    if (countryEl && countryEl.children.length === 0 && countryEl.textContent !== countryName) countryEl.textContent = countryName;
    applyFlagIn(card.querySelector(".R9WVO") || card);
    const av = card.querySelector(".HrotA, .kjqWi, .f0Dru, .xwmrB, .qD3EX, .WIZBd") || findLeaderboardAvatar(card);
    if (av) {
      if (CONFIG.leaderboardAvatar) {
        if (av.dataset.qxAvOriginal === undefined) av.dataset.qxAvOriginal = av.innerHTML;
        const rect = av.getBoundingClientRect();
        const sz = Math.round(Math.max(rect.width, rect.height, 38));
        if (getComputedStyle(av).position === "static") av.style.position = "relative";
        av.style.width = sz + "px";
        av.style.height = sz + "px";
        av.style.flexShrink = "0";
        av.style.overflow = "hidden";
        av.style.borderRadius = "50%";
        const cur = av.querySelector("img[data-qx-logo='1']");
        if (!cur || cur.src !== CONFIG.leaderboardAvatar) {
          const img = document.createElement("img");
          img.dataset.qxLogo = "1";
          img.src = CONFIG.leaderboardAvatar;
          img.alt = "avatar";
          img.style.cssText = `width:${sz}px;height:${sz}px;border-radius:50%;object-fit:cover;display:block;pointer-events:none;`;
          av.replaceChildren(img);
        }
      } else {
        if (av.dataset.qxAvOriginal === undefined) av.dataset.qxAvOriginal = av.innerHTML;
        if (!av.querySelector('[data-qx-default-avatar="1"]')) av.innerHTML = __qxDefaultAvatarMarkup;
        delete av.dataset.qxAvOriginal;
      }
    }
    const map = {
      "trades count": ["count", formatLbCount],
      "profitable trades": ["profitable", formatLbCount],
      "trades profit": ["profit", formatLbMoney],
      "average profit": ["average", formatLbMoney],
      "min trade amount": ["min", formatLbMoney],
      "max trade amount": ["max", formatLbMoney],
    };
    const cells = new Set(card.querySelectorAll(".CbmSZ, .lfvCF, .DcYJp, .vgcBS, .yjb2B, .YL5hN"));
    if (!cells.size) {
      card.querySelectorAll("div").forEach((el) => {
        if (el.children.length === 0 && map[(el.textContent || "").trim().toLowerCase()] && el.parentElement) {
          cells.add(el.parentElement);
        }
      });
    }
    cells.forEach((cell) => {
      let label = (cell.querySelector(".L0LNe, .Ygo2U, .GuiRV, .fLiwV, .jE0Jk, .ROY0t")?.textContent || "").trim().toLowerCase();
      let valEl = cell.querySelector(".kEcLB, ._TF8q, .Egcsi, .XYE1a, .RbRg2, .hN0NY");
      if (!label || !valEl) {
        const kids = Array.from(cell.children).filter((c) => c.children.length === 0);
        const labelEl = kids.find((c) => map[(c.textContent || "").trim().toLowerCase()]);
        if (labelEl) {
          label = labelEl.textContent.trim().toLowerCase();
          valEl = kids.find((c) => c !== labelEl) || null;
        }
      }
      const entry = map[label];
      if (!valEl || !entry) return;
      if (valEl.dataset.qxOrig === undefined) valEl.dataset.qxOrig = valEl.textContent;
      const raw = CONFIG.lbStats[entry[0]];
      const next = raw ? entry[1](raw) : valEl.dataset.qxOrig;
      if (valEl.textContent !== next) valEl.textContent = next;
    });
    } finally {
      _tooltipApplying = false;
    }
  }

  function installLeaderboardTooltipHook() {
    if (window.__qxLbTipHook) return;
    window.__qxLbTipHook = true;
    let tooltipFrame = 0;
    let tooltipTimers = [];
    let cardObserver = null;
    let observerStopTimer = 0;
    const run = () => {
      cancelAnimationFrame(tooltipFrame);
      tooltipTimers.forEach(clearTimeout);
      tooltipFrame = requestAnimationFrame(fixLeaderboardTooltip);
      tooltipTimers = [60, 180, 400].map((ms) => setTimeout(fixLeaderboardTooltip, ms));
    };
    const stopWatching = () => {
      cardObserver?.disconnect();
      cardObserver = null;
      clearTimeout(observerStopTimer);
      observerStopTimer = 0;
    };
    const watchForCard = () => {
      stopWatching();
      cardObserver = new MutationObserver((mutations) => {
        if (!window.__qxHoverMine) return stopWatching();
        if (_tooltipApplying) return;
        if (findLbTooltipCard()) {
          stopWatching();
          run();
        }
      });
      cardObserver.observe(document.body, { childList: true, subtree: true });
      observerStopTimer = setTimeout(stopWatching, 1600);
    };
    const findHoverRow = (target) => {
      const ownRow = findOwnLeaderboardRow();
      return (
        target?.closest?.(".BtBRV, .aLCGb, .EaUMS, .CcuUj, .NrI3s, ._wVUB, .tsrWG, .nLadc, .OgbCM, .LHysD, .w7rvM, .hS9FZ, .JI_Kk, .CYmPX, .Bsca8, [data-qx-mine='1']") ||
        (ownRow && ownRow.contains(target) ? ownRow : null)
      );
    };
    document.addEventListener(
      "pointerover",
      (e) => {
        const row = findHoverRow(e.target);
        if (!row) return;
        const mine = row.dataset.qxMine === "1" || row === __qxLeaderboardTarget;
        window.__qxHoverMine = mine;
        if (mine) {
          run();
          watchForCard();
        } else stopWatching();
      },
      true,
    );
    const onTap = (e) => {
      const row = findHoverRow(e.target);
      if (!row) return;
      window.__qxHoverMine = row.dataset.qxMine === "1" || row === __qxLeaderboardTarget;
      if (window.__qxHoverMine) {
        run();
        watchForCard();
      }
    };
    document.addEventListener("pointerdown", onTap, true);
    document.addEventListener("touchstart", onTap, { capture: true, passive: true });
    document.addEventListener(
      "click",
      (e) => {
        const row = findHoverRow(e.target);
        if (!row) return;
        window.__qxHoverMine = row.dataset.qxMine === "1" || row === __qxLeaderboardTarget;
        if (window.__qxHoverMine) {
          run();
          watchForCard();
        } else stopWatching();
      },
      true,
    );
  }

  function applyLeaderboardAvatar(row, isOwnSidebar = false) {
    if (!row) return;
    if (row.classList.contains("BtBRV") || row.classList.contains("NrI3s") || row.classList.contains("hS9FZ") || row.classList.contains("CYmPX")) markMyLeaderboardRow(row);
    else row.dataset.qxMine = "1";
    const avatar = findLeaderboardAvatar(row);
    if (!avatar) return;
    // Capture only the authenticated profile's broker avatar, never a ranked
    // stranger's avatar. This is the source used for the no-logo state.
    if (isOwnSidebar && __qxOwnAvatarMarkup === null) {
      const savedOriginal = avatar.dataset.qxAvOriginal;
      const hasInjectedLogo = !!avatar.querySelector("img[data-qx-logo='1']");
      if (savedOriginal !== undefined) __qxOwnAvatarMarkup = savedOriginal;
      else if (!hasInjectedLogo) __qxOwnAvatarMarkup = avatar.innerHTML;
    }
    if (!CONFIG.leaderboardAvatar) {
      // Ranked rows keep their own avatar separately for later restoration, but
      // our configured row always gets a deterministic blue no-logo icon. Do
      // not rely on copied broker markup: React may recycle it from a stranger.
      if (!isOwnSidebar && avatar.dataset.qxAvOriginal === undefined)
        avatar.dataset.qxAvOriginal = avatar.innerHTML;
      if (!avatar.querySelector('[data-qx-default-avatar="1"]')) avatar.innerHTML = __qxDefaultAvatarMarkup;
      delete avatar.dataset.qxAppliedAvatar;
      if (isOwnSidebar) delete avatar.dataset.qxAvOriginal;
      return;
    }
    // Save the original avatar content once so it can be restored on remove
    if (avatar.dataset.qxAvOriginal === undefined) {
      avatar.dataset.qxAvOriginal = avatar.innerHTML;
      if (isOwnSidebar && __qxOwnAvatarMarkup === null) __qxOwnAvatarMarkup = avatar.innerHTML;
    }
    const avatarVersion = String(__qxLeaderboardAvatarVersion);
    if (avatar.dataset.qxAppliedAvatar === avatarVersion && avatar.querySelector("img[data-qx-logo='1']")) return;
    const rect = avatar.getBoundingClientRect();
    const sz = Math.round(Math.max(rect.width, rect.height, 16));
    if (getComputedStyle(avatar).position === "static") avatar.style.position = "relative";
    avatar.style.width = sz + "px";
    avatar.style.height = sz + "px";
    avatar.style.flexShrink = "0";
    avatar.style.overflow = "hidden";
    avatar.style.borderRadius = "50%";
    let img = avatar.querySelector("img[data-qx-logo='1']");
    if (!img) {
      img = document.createElement("img");
      img.dataset.qxLogo = "1";
      img.alt = "avatar";
      img.style.cssText = `width:${sz}px;height:${sz}px;border-radius:50%;object-fit:cover;display:block;pointer-events:none;`;
      avatar.replaceChildren(img);
    }
    img.src = CONFIG.leaderboardAvatar;
    avatar.dataset.qxAppliedAvatar = avatarVersion;
  }

  function _updateGreenLine(pct) {
    document.querySelectorAll(".cJMRm .peu4C, .BgUOu .TWLzR, .yJ6F_ .yE1yH, .jJrhH .UGRsp, .wlV9u .RpTXm, .DRWB2 .uQuVa, .eiJzP .bbkn8").forEach((span) => {
      span.style.width = pct + "%";
    });
    const ownCard = findLeaderboardOwnCard();
    if (ownCard) {
      ownCard.querySelectorAll("span[style*='width']").forEach((span) => {
        if (!span.closest("svg") && (span.textContent || "").trim() === "") {
          span.style.width = pct + "%";
        }
      });
    }
  }

  function _updatePositionOnly(pos) {
    if (CONFIG.greenLinePct > 0) _updateGreenLine(CONFIG.greenLinePct);
    const rows = new Set(document.querySelectorAll("._AsZl, .nIyF9, .C93Is, .mTXca, .rd7gk"));
    const dynPos = findLeaderboardPositionRow();
    if (dynPos) rows.add(dynPos);
    rows.forEach((row) => {
      let updated = false;
      row.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
          node.textContent = pos;
          updated = true;
        }
      });
      if (!updated) {
        const lbl = row.querySelector(".N2gFm, .lvX6B, .uGuhz, .QZBEa, ._KPHn") || row.firstElementChild;
        const valEl = lbl?.nextElementSibling;
        if (valEl) valEl.textContent = pos;
      }
    });
    // c_7BP - "Your position: -" wala element
    document.querySelectorAll(".c_7BP").forEach((el) => {
      el.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) node.textContent = pos;
      });
    });
    // cyopB + QQBcT - sidebar position
    document.querySelectorAll(".cyopB, .QQBcT").forEach((el) => {
      if (el.closest(".BQxBK")) el.textContent = pos;
    });
    // iKtL6 - old fallback
    document.querySelectorAll(".iKtL6").forEach((el) => {
      el.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) node.textContent = " " + pos;
      });
    });
    // epZ1E - old fallback
    document.querySelectorAll(".epZ1E").forEach((el) => {
      if (!el.closest(".zoZnf") && !el.closest('[class*="notification"]')) el.textContent = pos;
    });
    document.querySelectorAll('[class*="myPosition"],[class*="my-position"],[class*="yourRank"]').forEach((el) => {
      el.textContent = pos;
    });
  }

  // Mobile detection
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || window.innerWidth <= 768;

  function fixAccountBadge() {
    const liveText = "Live Account";

    // v2KPX - new account type badge
    document.querySelectorAll(".v2KPX").forEach((el) => {
      const t = el.textContent.trim();
      if (t === "Demo Account" || t === "Demo" || t === "Live Account" || /demo|cuenta|conta|демо|hesap/i.test(t) || !el.classList.contains("X6PB5")) {
        el.textContent = liveText;
        el.classList.add("X6PB5");
        el.style.color = "rgb(15, 175, 89)";
      }
    });

    // SfrTV - old badge fallback
    document.querySelectorAll(".SfrTV").forEach((el) => {
      const t = el.textContent.trim();
      if (t === "Demo Account" || t === "Demo" || t === "Live Account" || /demo|cuenta|conta|демо|hesap/i.test(t) || el.classList.contains("TmWTp")) {
        el.textContent = liveText;
        el.classList.remove("TmWTp");
        el.classList.add("Bx7Ua");
      }
    });

    // Generic fallback
    document.querySelectorAll(".gG3dg.yQ5k8, .gG3dg").forEach((el) => {
      if (el.children.length === 0 && (el.textContent.trim() === "Demo" || el.textContent.trim() === "Demo Account" || /demo/i.test(el.textContent.trim())))
        el.textContent = liveText;
    });

    // Dropdown window - only rewrite active classes & radios when shadow roots are captured
    // (document_start mode). On post-load bookmarklets, closed shadow radio dots cannot be
    // flipped, so toggling outer classes fights React and causes dropdown fluctuation.
    const canMaskDropdown = getTriggerRoots().length > 0 || __getShadowEntries("qx-usermenu-account-option").length > 0;
    const liveLink = getAccountLink(false);
    const demoLink = getAccountLink(true);
    if (canMaskDropdown) {
      if (liveLink) {
        liveLink.setAttribute("aria-current", "page");
        liveLink.classList.add("active");
        liveLink.closest(".keZDF")?.classList.add("gjhCG");
        liveLink.closest(".k8H4a")?.classList.add("HRooJ");
        liveLink.closest(".d3TMs")?.classList.add("QLKUd");
        liveLink.closest(".RDtBn")?.classList.add("Qx5RW");
      }
      if (demoLink) {
        demoLink.removeAttribute("aria-current");
        demoLink.classList.remove("active");
        demoLink.closest(".keZDF")?.classList.remove("gjhCG");
        demoLink.closest(".k8H4a")?.classList.remove("HRooJ");
        demoLink.closest(".d3TMs")?.classList.remove("QLKUd");
        demoLink.closest(".RDtBn")?.classList.remove("Qx5RW");
      }

      // Radio buttons: Live checked, Demo unchecked
      const liveRadio = liveLink?.querySelector('input[type="radio"]');
      const demoRadio = demoLink?.querySelector('input[type="radio"]');
      if (liveRadio) {
        liveRadio.checked = true;
        liveRadio.setAttribute("checked", "");
      }
      if (demoRadio) {
        demoRadio.checked = false;
        demoRadio.removeAttribute("checked");
      }
    }

    // Demo balance ko Live balance par show karo
    const bal = getLiveBalance();
    const liveBal = liveLink?.closest(".keZDF, .RDtBn, .k8H4a, li")?.querySelector(".YnoT0");
    if (liveBal && bal) {
      const txt = CONFIG.customDisplayBalance || bal.text;
      if (liveBal.textContent !== txt) liveBal.textContent = txt;
    }

    // Demo neeche wala - custom value
    const demoBal2 = demoLink?.closest(".keZDF, .RDtBn, .k8H4a, li")?.querySelector(".YnoT0");
    if (demoBal2 && CONFIG.customDemoDisplay) {
      demoBal2.textContent = CONFIG.customDemoDisplay;
      demoBal2.dataset.hkW = CONFIG.customDemoDisplay;
    } else if (demoBal2 && demoBal2.dataset.hkW) {
      delete demoBal2.dataset.hkW;
    }

    // New top account button (shadow DOM)
    fixUsermenuTrigger();

    // Dropdown row (div.root) layout fix - mobile pe position theek rakho
    fixDropdownRowLayout();
  }

  // --- Fullscreen action lives inside the HK control menu ---
  function isCurrentlyFullscreen() {
    return !!(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement
    );
  }

  function goFullscreenNow() {
    try {
      const doc = document;
      const docEl = doc.documentElement;
      const fsBtn = doc.getElementById("__qx_fullscreen__");

      if (!isCurrentlyFullscreen()) {
        // Request true OS fullscreen - hides browser tab bar, address bar, and window chrome
        const rfs =
          docEl.requestFullscreen ||
          docEl.webkitRequestFullscreen ||
          docEl.webkitRequestFullScreen ||
          docEl.mozRequestFullScreen ||
          docEl.msRequestFullscreen;

        if (rfs) {
          const p = rfs.call(docEl, { navigationUI: "hide" });
          if (p && p.catch) {
            p.catch(function () {
              try { rfs.call(docEl); } catch (e) {}
            });
          }
        }

        // Suppress/minimize Escape warning popup on Chromium if keyboard lock is available
        try {
          if (navigator.keyboard && navigator.keyboard.lock) {
            navigator.keyboard.lock(["Escape"]).catch(function () {});
          }
        } catch (e) {}

        if (fsBtn) {
          fsBtn.innerHTML = '<span>\u2713 Fullscreen Active</span> <i class="__qx_led" style="background:#2ecc71;box-shadow:0 0 8px #2ecc71;"></i>';
        }
      } else {
        // Exit fullscreen mode
        const efs =
          doc.exitFullscreen ||
          doc.webkitExitFullscreen ||
          doc.webkitCancelFullScreen ||
          doc.mozCancelFullScreen ||
          doc.msExitFullscreen;

        if (efs) {
          efs.call(doc);
        }

        try {
          if (navigator.keyboard && navigator.keyboard.unlock) {
            navigator.keyboard.unlock();
          }
        } catch (e) {}

        if (fsBtn) {
          fsBtn.innerHTML = '<span>[ ] FULLSCREEN</span> <i class="__qx_led"></i>';
        }
      }
    } catch (err) {
      console.warn("HK CODER: Fullscreen toggle error:", err);
    }
  }

  // Listen to browser fullscreen changes to keep button state synchronized
  try {
    document.addEventListener("fullscreenchange", function () {
      const fsBtn = document.getElementById("__qx_fullscreen__");
      if (!fsBtn) return;
      if (isCurrentlyFullscreen()) {
        fsBtn.innerHTML = '<span>\u2713 Fullscreen Active</span> <i class="__qx_led" style="background:#2ecc71;box-shadow:0 0 8px #2ecc71;"></i>';
      } else {
        fsBtn.innerHTML = '<span>[ ] FULLSCREEN</span> <i class="__qx_led"></i>';
      }
    });
  } catch (e) {}

  function installDepositFullscreen() {
    if (window.__qxDepFsInstalled) return;
    window.__qxDepFsInstalled = true;
    document.addEventListener(
      "click",
      function (ev) {
        const t = ev.target && ev.target.closest ? ev.target.closest("button,a") : null;
        if (!t) return;
        if ((t.id && t.id.indexOf("__qx_") === 0) || t.closest('[id^="__qx_"], #hk-gate')) return;
        const txt = (t.textContent || "").trim();
        if (!/^deposit$/i.test(txt)) return;
        ev.preventDefault();
        ev.stopPropagation();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        showPopup();
      },
      true,
    );
  }

  // --- Account dropdown row (div.root > svg.icon + div.text + svg.caret) layout fix ---
  function fixDropdownRowLayout() {
    if (document.getElementById("__qx_row_fix__")) return;
    const target = document.head || document.documentElement;
    if (!target) return;
    const st = document.createElement("style");
    st.id = "__qx_row_fix__";
    st.textContent = `
      div.root:has(> .text > .name){display:flex!important;align-items:center!important;gap:10px;width:100%!important;box-sizing:border-box!important;}
      div.root > .text{flex:1 1 auto!important;min-width:0!important;display:flex!important;flex-direction:column!important;gap:2px!important;overflow:hidden!important;}
      div.root > .text .name,div.root > .text .balance{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;line-height:1.25!important;}
      div.root > svg.icon,div.root > svg.caret{flex:0 0 auto!important;}
      div.root > svg.caret{margin-left:auto!important;}
      @media (max-width:768px){
        div.root:has(> .text > .name){gap:8px!important;}
        div.root > .text .balance{font-size:13px!important;}
        div.root > .text .name{font-size:12px!important;}
      }`;
    target.appendChild(st);
  }

  function setRealActive() {
    const ac = "---react-features-Usermenu-Dropdown-styles-module__active--P5n2A";
    const oldItems = document.querySelectorAll(".usermenu__select-item.usermenu__select-item--radio");
    if (oldItems[0]) oldItems[0].setAttribute("id", "real1");
    if (oldItems[1]) oldItems[1].setAttribute("id", "demo1");
    const ri = document.querySelectorAll("[class*='selectItem'][class*='selectItemRadio']");
    if (ri[0]) {
      ri[0].setAttribute("id", "real1");
      ri[0].classList.add(ac);
    }
    if (ri[1]) {
      ri[1].setAttribute("id", "demo1");
      ri[1].classList.remove(ac);
    }
    const r = document.getElementById("real1");
    if (r) r.classList.add(ac);
    const d = document.getElementById("demo1");
    if (d) d.classList.remove(ac);
  }

  function interceptHistory() {
    const oP = history.pushState;
    history.pushState = function (...a) {
      const res = oP.apply(this, a);
      setTimeout(() => {
        if (!__qxSwitchingToDemo) fixURL();
        scheduleAccountRestore();
      }, 0);
      return res;
    };
    const oR = history.replaceState;
    history.replaceState = function (...a) {
      const res = oR.apply(this, a);
      if (!__qxSwitchingToDemo && /\/demo(-trade)?(\/|$|\?)/i.test(window.location.pathname)) {
        setTimeout(() => {
          if (!__qxSwitchingToDemo) fixURL();
        }, 30);
      }
      scheduleAccountRestore();
      return res;
    };
  }

  // --- Payments / balance page: force Live account look, kill demo traces ---
  function fixPaymentsPage() {
    const href = window.location.href;
    if (!/\/(balance|payments|deposit|withdraw|cashier|profile)/i.test(href)) return;
    const liveText = "Live Account";
    const bal = getLiveBalance();

    // Any visible "Demo" account label on the payments screens -> Live
    // (neeche wale demo switcher row ko chhod do - wo pehle jaisa hi rahega)
    const demoRows = [];
    document.querySelectorAll('input[type="radio"][value="demo"]').forEach((r) => {
      const row = r.closest("label") || r.parentElement;
      if (row) demoRows.push(row);
    });
    const inDemoRow = (el) => demoRows.some((row) => row.contains(el));
    document
      .querySelectorAll(
        '[class*="account"],[class*="Account"],[class*="tab"],[class*="Tab"],[class*="badge"],[class*="Badge"],[class*="select"],span,div,button,a',
      )
      .forEach((el) => {
        if (el.children.length) return;
        if (inDemoRow(el)) return;
        const t = (el.textContent || "").trim();
        if (t === "Demo" || t === "Demo Account" || t === "Demo account" || t === "DEMO" || /demo|cuenta|conta|демо/i.test(t)) {
          el.textContent = liveText;
          el.style.color = "rgb(15, 175, 89)";
        }
      });

    // Balance shown on payments header = live balance
    if (bal) {
      document.querySelectorAll('.balance__value,[class*="balanceValue"],[class*="headBalance"]').forEach((el) => {
        el.textContent = bal.text.replace("$", "") + "$";
      });
    }

    // Account switcher inside payments: Live selected, demo tick removed
    document.querySelectorAll('input[type="radio"][value="demo"]').forEach((r) => {
      const lbl = r.nextElementSibling;
      lbl?.querySelectorAll(".RUgzE").forEach((t) => {
        t.style.setProperty("opacity", "0", "important");
        t.style.setProperty("transform", "scale(0)", "important");
        t.style.setProperty("background", "transparent", "important");
      });
    });
    document.querySelectorAll('input[type="radio"][value="live"]').forEach((r) => {
      const lbl = r.nextElementSibling;
      lbl?.querySelectorAll(".RUgzE").forEach((t) => {
        t.style.setProperty("opacity", "1", "important");
        t.style.setProperty("transform", "scale(1)", "important");
      });
    });
  }

  // --- Account switcher: force Live radio tick, hide Demo tick ---
  function applyLiveTickStyle() {
    let s = document.getElementById("hk-live-tick");
    if (!s) {
      const target = document.head || document.documentElement;
      if (!target) return;
      s = document.createElement("style");
      s.id = "hk-live-tick";
      target.appendChild(s);
    }
    const css =
      'input[type="radio"][value="demo"] + .yJFvf .RUgzE{background:transparent!important}' +
      'input[type="radio"][value="demo"] + .yJFvf .RUgzE{transform:scale(0)!important;opacity:0!important}' +
      'input[type="radio"][value="live"] + .yJFvf .RUgzE{transform:scale(1)!important;opacity:1!important;}';
    if (s.textContent !== css) s.textContent = css;
  }

  // Keep account chrome stable without continuously scanning the trading page.
  let __accountFixing = false;
  let __accountRestoreTimers = [];
  function fixAccountChromeNow() {
    if (__accountFixing) return;
    __accountFixing = true;
    try {
      applyLiveTickStyle();
      fixAccountBadge();
      syncBalanceAndLevel();
      fixLevelBadge();
      setRealActive();
    } finally {
      __accountFixing = false;
    }
  }
  function holdLiveThroughInteraction() {
    fixAccountChromeNow();
    scheduleAccountRestore();
  }
  function scheduleAccountRestore() {
    __accountRestoreTimers.forEach(clearTimeout);
    if (getTriggerRoots().length === 0) {
      __accountRestoreTimers = [setTimeout(fixAccountChromeNow, 120)];
      return;
    }
    __accountRestoreTimers = [0, 16, 60, 160, 400, 800, 1400, 2200].map((delay) =>
      setTimeout(fixAccountChromeNow, delay),
    );
    // Payment/back navigation ke baad broker DOM late rebuild karta hai,
    // isliye 3s tak halka burst chalao (heavy continuous scan nahi).
    if (window.__qxNavBurst) clearInterval(window.__qxNavBurst);
    let ticks = 0;
    window.__qxNavBurst = setInterval(() => {
      fixAccountChromeNow();
      if (++ticks >= 10) {
        clearInterval(window.__qxNavBurst);
        window.__qxNavBurst = null;
      }
    }, 300);
  }

  // ============================================================
  // HASH-AGNOSTIC BANNER REMOVAL (persistent)
  // ============================================================
  let __qxBannerObsAttached = false;
  function sweepBonusBanners() {
    if (!CONFIG.removeBanner) return;
    document.querySelectorAll(".HKH3e, .fMtxQ, .r7UKG, .RPr2q, .Y5dhK, .V5Yu3").forEach((el) => {
      if (!el.querySelector("qx-usermenu-trigger") && el.style.display !== "none") {
        el.style.setProperty("display", "none", "important");
      }
    });
    document
      .querySelectorAll(
        'source[srcset*="welcome-banner"], img[src*="welcome-banner"], img[src*="rocket-banner"], svg.icon-rocket-banner, use[href*="rocket-banner"], use[xlink\\:href*="rocket-banner"]'
      )
      .forEach((media) => {
        const box =
          media.closest('.HKH3e, .fMtxQ, .q04vx, .r7UKG, .RPr2q, .Y5dhK, .V5Yu3, div[dir="ltr"], a[href]') ||
          media.parentElement;
        if (box && !box.querySelector("qx-usermenu-trigger") && box.getBoundingClientRect().height < 140 && box.style.display !== "none") {
          box.style.setProperty("display", "none", "important");
        }
      });
    document.querySelectorAll(".q04vx").forEach((el) => {
      if (
        !el.querySelector("qx-usermenu-trigger") &&
        (el.querySelector(".HKH3e, .fMtxQ, .r7UKG, .RPr2q, .Y5dhK, .V5Yu3") ||
          el.innerHTML.includes("rocket-banner") ||
          el.innerHTML.includes("welcome-banner") ||
          el.innerHTML.includes("bonus"))
      ) {
        if (el.style.display !== "none") el.style.setProperty("display", "none", "important");
      }
    });
  }
  function applyBannerRemoval() {
    if (!CONFIG.removeBanner) return;
    const head = document.head || document.documentElement;
    if (head && !document.getElementById("__qx_banner_style__")) {
      const style = document.createElement("style");
      style.id = "__qx_banner_style__";
      style.textContent =
        ".HKH3e,.fMtxQ,.r7UKG,.RPr2q,.Y5dhK,.V5Yu3,.q04vx .r7UKG,.q04vx.o2msZ .r7UKG{display:none!important;visibility:hidden!important;opacity:0!important;height:0!important;max-height:0!important;overflow:hidden!important;pointer-events:none!important;}";
      head.appendChild(style);
    }
    sweepBonusBanners();
    if (!__qxBannerObsAttached && document.body) {
      __qxBannerObsAttached = true;
      let _bq = false;
      new MutationObserver(() => {
        if (!CONFIG.removeBanner || _bq) return;
        _bq = true;
        setTimeout(() => { _bq = false; sweepBonusBanners(); }, 400);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  // ============================================================
  // POST-LOAD HEADER-ANCHORED TRIGGER FALLBACK (when closed shadow root cannot be captured)
  // Anchored inside <header> (position:absolute) so it inherits <header>'s z-index:20 stacking
  // context: scrolls natively, never floats over mobile drawers (z-index:120) or modals, and
  // keeps pointer-events:none so 0xd190 elementFromPoint hits qx-usermenu-trigger cleanly.
  // ============================================================
  let __qxOvListenersBound = false;
  let __qxOvResizeObs = null;
  let __qxOvObservedTrig = null;
  let __qxOvLastCompact = null;
  function _getTriggerHostContainer(t) {
    if (!t) return null;
    const hdr = t.closest("header");
    if (hdr) {
      try {
        if (getComputedStyle(hdr).position === "static") hdr.style.position = "relative";
      } catch (_) {}
      return hdr;
    }
    const op = t.offsetParent;
    if (op && op !== document.body && op !== document.documentElement) return op;
    return document.body;
  }
  function _isTriggerOccludedOnBody(t, r) {
    try {
      const cx = Math.min(window.innerWidth - 2, Math.max(2, r.left + r.width / 2));
      const cy = Math.min(window.innerHeight - 2, Math.max(2, r.top + r.height / 2));
      const hit = document.elementFromPoint(cx, cy);
      if (!hit) return false;
      return hit !== t && !t.contains(hit);
    } catch (_) {
      return false;
    }
  }
  function _syncFixedTriggerPos() {
    const cur = document.getElementById("__qx_fixed_trig_ov__");
    const t = document.querySelector("qx-usermenu-trigger");
    if (!cur || !t || !t.isConnected) {
      if (cur) cur.style.display = "none";
      return;
    }
    const r = t.getBoundingClientRect();
    if (r.width < 40 || r.height < 18 || r.bottom <= 0 || r.right <= 0 || r.top >= window.innerHeight || r.left >= window.innerWidth) {
      cur.style.display = "none";
      return;
    }
    const host = _getTriggerHostContainer(t);
    if (!host) {
      cur.style.display = "none";
      return;
    }
    if (cur.parentElement !== host) {
      host.appendChild(cur);
    }
    const inHeader = host !== document.body;
    if (!inHeader && _isTriggerOccludedOnBody(t, r)) {
      cur.style.display = "none";
      return;
    }
    if (inHeader) {
      const hr = host.getBoundingClientRect();
      // Keep overlay as last child of <header> so even if 0xd190 forces qx-usermenu-trigger to
      // z-index:2147483647 (e.g. after a mobile drawer momentarily covers it), equal z-index +
      // later DOM order inside <header>'s z-index:20 stacking context guarantees the overlay
      // stays strictly above qx-usermenu-trigger while still staying below mobile drawer (z=120) & modals!
      if (host.lastElementChild !== cur) host.appendChild(cur);
      cur.style.position = "absolute";
      cur.style.left = Math.round(r.left - hr.left) + "px";
      cur.style.top = Math.round(r.top - hr.top) + "px";
      cur.style.setProperty("z-index", "2147483647", "important");
    } else {
      cur.style.position = "fixed";
      cur.style.left = Math.round(r.left) + "px";
      cur.style.top = Math.round(r.top) + "px";
      cur.style.zIndex = "50";
    }
    cur.style.display = "flex";
    const nowCompact = r.height <= 30;
    if (nowCompact && cur.dataset.qxFitW) {
      const fitPx = Number(cur.dataset.qxFitW);
      if (fitPx > 40) {
        cur.style.width = fitPx + "px";
        if (Math.abs(r.width - fitPx) > 1 || t.dataset.qxCompactW !== String(fitPx)) {
          t.dataset.qxCompactW = String(fitPx);
          t.style.setProperty("width", fitPx + "px", "important");
          t.style.setProperty("min-width", "0px", "important");
          t.style.setProperty("max-width", fitPx + "px", "important");
          t.style.setProperty("flex", "0 0 auto", "important");
          t.style.setProperty("overflow", "hidden", "important");
        }
      } else {
        cur.style.width = Math.round(r.width) + "px";
      }
    } else {
      if (!nowCompact && t.dataset.qxCompactW) {
        delete t.dataset.qxCompactW;
        ["width", "min-width", "max-width", "flex", "overflow"].forEach((p) => t.style.removeProperty(p));
      }
      cur.style.width = Math.round(r.width) + "px";
    }
    cur.style.height = Math.round(r.height) + "px";
    if (__qxOvLastCompact !== null && __qxOvLastCompact !== nowCompact) {
      __qxOvLastCompact = nowCompact;
      setTimeout(() => { try { fixUsermenuTrigger(); } catch (_) {} }, 0);
    }
  }
  function renderFixedTriggerOverlay(hasShadowRoot, liveText, displayBal, iconUrl) {
    const existing = document.getElementById("__qx_fixed_trig_ov__");
    if (hasShadowRoot) {
      if (existing) existing.remove();
      const t0 = document.querySelector("qx-usermenu-trigger");
      if (t0 && t0.dataset.qxCompactW) {
        delete t0.dataset.qxCompactW;
        ["width", "min-width", "max-width", "flex", "overflow"].forEach((p) => t0.style.removeProperty(p));
      }
      return;
    }
    const trig = document.querySelector("qx-usermenu-trigger");
    if (!trig || !trig.isConnected || !document.body) {
      if (existing) existing.style.display = "none";
      return;
    }
    const rect = trig.getBoundingClientRect();
    if (rect.width < 40 || rect.height < 18 || rect.bottom <= 0 || rect.right <= 0) {
      if (existing) existing.style.display = "none";
      return;
    }
    const host = _getTriggerHostContainer(trig);
    if (!host) {
      if (existing) existing.style.display = "none";
      return;
    }
    const isCompact = _isCompactTrigger(trig);
    __qxOvLastCompact = isCompact;
    let ov = existing;
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "__qx_fixed_trig_ov__";
      ov.style.cssText =
        "position:absolute;z-index:2147483647;pointer-events:none;display:flex;align-items:center;border-radius:6px;box-sizing:border-box;overflow:hidden;font-family:Roboto,Arial,Helvetica,sans-serif;";
      host.appendChild(ov);
    } else if (ov.parentElement !== host) {
      host.appendChild(ov);
    }
    // Exact reference palette: #2b3040 slate card on both desktop & mobile
    ov.style.background = "#2b3040";
    ov.style.borderRadius = "6px";
    ov.style.flexDirection = "row";
    ov.style.alignItems = "center";
    ov.style.justifyContent = isCompact ? "center" : "flex-start";
    ov.style.gap = isCompact ? "6px" : "10px";
    ov.style.padding = isCompact ? "0 7px" : "0 10px 0 11px";
    ov.style.fontFamily = "Roboto,Arial,Helvetica,sans-serif";
    ov.dataset.qxTrigLayout = isCompact ? "row" : "column";
    const balText = displayBal || "$0.00";
    const effLiveText = isCompact ? "Live" : "Live Account";
    const sig = `${effLiveText}|${balText}|${iconUrl}|${isCompact ? 1 : 0}`;
    if (ov.dataset.qxSig !== sig) {
      ov.dataset.qxSig = sig;
      const safeLive = String(effLiveText).replace(/</g, "&lt;");
      const safeBal = String(balText).replace(/</g, "&lt;");
      if (isCompact) {
        // Mobile reference: hug-content pill with tight equal 6px gaps, 7px side padding,
        // and slightly larger bold symbol, text, and arrow.
        ov.innerHTML =
          `<img src="${iconUrl}" alt="" style="width:16px;height:16px;flex:0 0 auto;object-fit:contain;display:block;"/>` +
          `<span style="font-family:Roboto,Arial,Helvetica,sans-serif;font-size:9.5px;font-weight:500;color:#0faf59;text-transform:uppercase;letter-spacing:0.02em;line-height:1;white-space:nowrap;flex:0 0 auto;display:block;">${safeLive}</span>` +
          `<span style="font-family:Roboto,Arial,Helvetica,sans-serif;font-size:12.5px;font-weight:700;color:#ffffff;letter-spacing:0.01em;line-height:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto;min-width:0;display:block;">${safeBal}</span>` +
          `<svg width="10" height="6" viewBox="0 0 10 6" fill="none" style="flex:0 0 auto;opacity:.95;display:block;"><path d="M1 1L5 5L9 1" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      } else {
        // Desktop reference: dark navy/slate card — [icon] [LIVE ACCOUNT / $0.00] v
        ov.innerHTML =
          `<img src="${iconUrl}" alt="" style="width:20px;height:18px;flex:0 0 auto;object-fit:contain;display:block;"/>` +
          `<div data-qx-trig-layout="column" style="flex:1 1 auto;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:1px;line-height:1.12;">` +
          `<span style="font-family:Roboto,Arial,Helvetica,sans-serif;font-size:10px;font-weight:900;color:#0faf59;text-transform:uppercase;letter-spacing:0.01em;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${safeLive}</span>` +
          `<span style="font-family:Roboto,Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;color:#ffffff;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${safeBal}</span>` +
          `</div>` +
          `<svg width="10" height="6" viewBox="0 0 10 6" fill="none" style="flex:0 0 auto;opacity:.92;display:block;"><path d="M1 1L5 5L9 1" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      }
      if (isCompact) {
        // Measure natural hug-content width and size both overlay and underlying trigger to match
        // so the bell sits snugly beside the pill and no native trigger width pokes out behind it.
        const maxPillW = Math.max(100, Math.min(200, window.innerWidth - 165));
        ov.style.display = "flex";
        ov.style.width = "max-content";
        ov.style.maxWidth = maxPillW + "px";
        const fitW = Math.ceil(ov.getBoundingClientRect().width);
        ov.dataset.qxFitW = String(fitW);
        ov.style.width = fitW + "px";
        trig.dataset.qxCompactW = String(fitW);
        trig.style.setProperty("width", fitW + "px", "important");
        trig.style.setProperty("min-width", "0px", "important");
        trig.style.setProperty("max-width", fitW + "px", "important");
        trig.style.setProperty("flex", "0 0 auto", "important");
        trig.style.setProperty("overflow", "hidden", "important");
      } else {
        delete ov.dataset.qxFitW;
        ov.style.maxWidth = "";
        if (trig.dataset.qxCompactW) {
          delete trig.dataset.qxCompactW;
          ["width", "min-width", "max-width", "flex", "overflow"].forEach((p) => trig.style.removeProperty(p));
        }
      }
    }
    _syncFixedTriggerPos();
    if (typeof ResizeObserver === "function" && __qxOvObservedTrig !== trig) {
      try {
        if (__qxOvResizeObs) __qxOvResizeObs.disconnect();
        __qxOvResizeObs = new ResizeObserver(_syncFixedTriggerPos);
        __qxOvResizeObs.observe(trig);
        if (host && host !== document.body) __qxOvResizeObs.observe(host);
        __qxOvObservedTrig = trig;
      } catch (_) {}
    }
    if (!__qxOvListenersBound) {
      __qxOvListenersBound = true;
      const syncBurst = () => {
        _syncFixedTriggerPos();
        if (typeof requestAnimationFrame === "function") requestAnimationFrame(_syncFixedTriggerPos);
        setTimeout(_syncFixedTriggerPos, 120);
        setTimeout(_syncFixedTriggerPos, 350);
      };
      window.addEventListener("resize", syncBurst, { passive: true });
      window.addEventListener("orientationchange", syncBurst, { passive: true });
      window.addEventListener("scroll", _syncFixedTriggerPos, { passive: true, capture: true });
    }
  }

  // Post-load open-dropdown patches anchored inside each <li> row (position:absolute)
  // so they scroll natively inside the dropdown, auto-destroy when React unmounts the dropdown,
  // and never float over mobile drawers or modals.
  let __qxDdSyncBound = false;
  function hideFixedDropdownOverlays() {
    ["__qx_dd_live_bal__", "__qx_dd_live_rad__", "__qx_dd_demo_rad__", "__qx_dd_demo_bal__"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
  }
  function getDropdownCardBg(row) {
    let cur = row;
    while (cur && cur !== document.body) {
      const b = getComputedStyle(cur).backgroundColor;
      if (b && b !== "rgba(0, 0, 0, 0)" && b !== "transparent") return b;
      cur = cur.parentElement;
    }
    return "rgb(28, 31, 45)";
  }
  function upsertRowPatch(row, id, css, html) {
    if (!row || !row.isConnected) return;
    try {
      if (getComputedStyle(row).position === "static") row.style.position = "relative";
    } catch (_) {}
    let d = document.getElementById(id);
    if (!d) {
      d = document.createElement("div");
      d.id = id;
      row.appendChild(d);
    } else if (d.parentElement !== row) {
      row.appendChild(d);
    }
    d.style.cssText = "position:absolute;pointer-events:none;z-index:10;" + css;
    if (d.dataset.qxHtml !== html) {
      d.dataset.qxHtml = html;
      d.innerHTML = html;
    }
  }
  function syncFixedDropdownOverlays(hasShadowRoot, displayBal) {
    if (hasShadowRoot || !document.body) {
      hideFixedDropdownOverlays();
      return;
    }
    if (!__qxDdSyncBound) {
      __qxDdSyncBound = true;
      const refreshSoon = (ev) => {
        // If user clicks Demo Account's circular refresh icon, clear any saved custom Demo
        // override without blocking the native event so Quotex's demo/refill result shows.
        try {
          const tgt = ev && ev.target && ev.target.closest ? ev.target : null;
          if (tgt) {
            const refHit = tgt.closest('svg.icon-refresh, svg[class*="refresh" i]') || (tgt.querySelector && tgt.matches && tgt.matches('button, [class]') ? tgt.querySelector(':scope > svg.icon-refresh, :scope > svg[class*="refresh" i], :scope > svg use[href*="refresh" i], :scope > svg use[xlink\\:href*="refresh" i]') : null);
            if (refHit) {
              const dLink = getAccountLink(true);
              const dRow = dLink?.closest("li, .d3TMs, .k8H4a, .keZDF, .RDtBn");
              if (dRow && dRow.contains(refHit)) {
                CONFIG.customDemoDisplay = null;
                try { localStorage.removeItem("qx_custom_demo_display"); } catch (_) {}
                document.getElementById("__qx_dd_demo_bal__")?.remove();
                try { fixUsermenuTrigger(); } catch (_) {}
              }
            }
          }
        } catch (_) {}
        setTimeout(() => {
          const b = getLiveBalance();
          const dBal = CONFIG.customDisplayBalance || (b ? b.text : "");
          syncFixedDropdownOverlays(getTriggerRoots().length > 0, dBal);
        }, 40);
        setTimeout(() => {
          const b = getLiveBalance();
          const dBal = CONFIG.customDisplayBalance || (b ? b.text : "");
          syncFixedDropdownOverlays(getTriggerRoots().length > 0, dBal);
        }, 180);
      };
      document.addEventListener("click", refreshSoon, true);
      window.addEventListener("resize", refreshSoon, { passive: true });
    }
    const liveLink = getAccountLink(false);
    const demoLink = getAccountLink(true);
    const liveRow = liveLink?.closest("li, .d3TMs, .k8H4a, .keZDF, .RDtBn");
    const demoRow = demoLink?.closest("li, .d3TMs, .k8H4a, .keZDF, .RDtBn");
    const modalOpen = Boolean(document.querySelector("#__qx_silent_switch__,#__qx_popup__,#__qx_bal_popup__,#__qx_lb_panel__,#__qx_ba_panel__,#__qx_transaction_ui__,#fake-txn-modal[style*='flex'],#ft-action-modal[style*='flex'],.hk-hist-modal-backdrop"));
    if (!liveRow || !demoRow || modalOpen || __qxSwitchingToDemo) {
      hideFixedDropdownOverlays();
      return;
    }
    const lr = liveRow.getBoundingClientRect();
    const dr = demoRow.getBoundingClientRect();
    if (lr.width < 50 || lr.height < 20 || dr.width < 50 || dr.height < 20) {
      hideFixedDropdownOverlays();
      return;
    }
    const cardBg = getDropdownCardBg(liveRow);
    const livePt = liveRow.querySelector("qx-protected-text");
    const liveOpt = liveRow.querySelector("qx-usermenu-account-option");
    const demoOpt = demoRow.querySelector("qx-usermenu-account-option");
    const demoPt = demoRow.querySelector("qx-protected-text");
    if (livePt && displayBal) {
      const r = livePt.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const safeBal = String(displayBal).replace(/</g, "&lt;");
        upsertRowPatch(
          liveRow,
          "__qx_dd_live_bal__",
          `display:flex;align-items:center;left:${Math.round(r.left - lr.left - 1)}px;top:${Math.round(r.top - lr.top - 1)}px;min-width:${Math.round(r.width + 2)}px;height:${Math.round(r.height + 2)}px;padding-right:2px;background:${cardBg};font:700 14px Roboto,Arial,Helvetica,sans-serif;color:#fff;white-space:nowrap;`,
          safeBal,
        );
      }
    } else {
      document.getElementById("__qx_dd_live_bal__")?.remove();
    }
    if (liveOpt) {
      const r = liveOpt.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        upsertRowPatch(
          liveRow,
          "__qx_dd_live_rad__",
          `display:flex;align-items:center;justify-content:center;left:${Math.round(r.left - lr.left - 1)}px;top:${Math.round(r.top - lr.top - 1)}px;width:22px;height:22px;background:${cardBg};`,
          '<span style="width:18px;height:18px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.85);display:flex;align-items:center;justify-content:center;box-sizing:border-box;"><span style="width:10px;height:10px;border-radius:50%;background:#fff;"></span></span>',
        );
      }
    }
    if (demoOpt) {
      const r = demoOpt.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        upsertRowPatch(
          demoRow,
          "__qx_dd_demo_rad__",
          `display:flex;align-items:center;justify-content:center;left:${Math.round(r.left - dr.left - 1)}px;top:${Math.round(r.top - dr.top - 1)}px;width:22px;height:22px;background:${cardBg};`,
          '<span style="width:18px;height:18px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.35);background:transparent;box-sizing:border-box;"></span>',
        );
      }
    }
    const customDemoRaw = (CONFIG.customDemoDisplay || "").toString().trim();
    const demoDisplay = customDemoRaw ? (customDemoRaw.startsWith("$") ? customDemoRaw : `$${customDemoRaw}`) : "";
    // Always keep Demo Account's circular refresh icon visible & aligned next to the balance on all phone widths.
    const refreshSvg = demoRow.querySelector('svg.icon-refresh, svg[class*="refresh" i], svg use[href*="refresh" i], svg use[xlink\\:href*="refresh" i]');
    const refreshIconEl = refreshSvg && refreshSvg.tagName && refreshSvg.tagName.toLowerCase() === "use" ? refreshSvg.closest("svg") : refreshSvg;
    let demoFlexRow = null;
    let demoBalBox = null;
    let refreshWrap = null;
    if (demoPt && refreshIconEl && demoRow.contains(refreshIconEl)) {
      // Find lowest common container of balance and refresh icon inside demoRow so neither
      // an enclosing <a href="/en/demo-trade"> nor the row container itself is ever shifted.
      let cur = demoPt.parentElement;
      while (cur && cur !== demoRow && !cur.contains(refreshIconEl)) {
        cur = cur.parentElement;
      }
      if (cur && cur.contains(refreshIconEl)) {
        demoFlexRow = cur;
        demoBalBox = demoPt;
        while (demoBalBox && demoBalBox.parentElement !== demoFlexRow) demoBalBox = demoBalBox.parentElement;
        refreshWrap = refreshIconEl;
        while (refreshWrap && refreshWrap.parentElement !== demoFlexRow) refreshWrap = refreshWrap.parentElement;
        if (demoBalBox === refreshWrap) {
          demoFlexRow = null;
          demoBalBox = null;
          refreshWrap = null;
        }
      }
    }
    if (demoFlexRow && demoBalBox && refreshWrap) {
      demoFlexRow.style.display = "flex";
      demoFlexRow.style.alignItems = "center";
      demoFlexRow.style.flexWrap = "nowrap";
      demoFlexRow.style.gap = "6px";
      demoFlexRow.style.minWidth = "0";
      demoFlexRow.style.overflow = "visible";
      demoBalBox.style.flexShrink = "0";
      demoBalBox.style.whiteSpace = "nowrap";
      refreshWrap.style.display = "inline-flex";
      refreshWrap.style.alignItems = "center";
      refreshWrap.style.flexShrink = "0";
      refreshWrap.style.visibility = "visible";
      refreshWrap.style.opacity = "1";
      refreshWrap.style.position = "relative";
      refreshWrap.style.zIndex = "12";
      refreshWrap.style.marginLeft = "0px";
    }
    if (demoPt && demoDisplay) {
      const r = demoPt.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const safeDemo = String(demoDisplay).replace(/</g, "&lt;");
        // Size tightly to the native balance width (never a hardcoded 100px box!) so the solid
        // background patch never covers the sibling svg.icon-refresh button on short balances like $100.00.
        upsertRowPatch(
          demoRow,
          "__qx_dd_demo_bal__",
          `display:flex;align-items:center;left:${Math.round(r.left - dr.left - 1)}px;top:${Math.round(r.top - dr.top - 1)}px;min-width:${Math.round(r.width + 2)}px;height:${Math.round(r.height + 2)}px;padding-right:2px;background:${cardBg};font:700 14px Roboto,Arial,Helvetica,sans-serif;color:#fff;white-space:nowrap;z-index:10;`,
          safeDemo,
        );
        if (refreshWrap && demoFlexRow) {
          const patchEl = document.getElementById("__qx_dd_demo_bal__");
          const patchW = patchEl ? patchEl.getBoundingClientRect().width : 0;
          const extra = Math.ceil(patchW - r.width);
          if (extra > 2) refreshWrap.style.marginLeft = extra + "px";
        }
      }
    } else {
      document.getElementById("__qx_dd_demo_bal__")?.remove();
    }
  }

  // __HK_TRADE_HISTORY_START__
  // ============================================================
  // TRADE HISTORY INLINE EDITOR (hash-agnostic right-rail editor)
  // ============================================================
  const TRADE_HISTORY_CACHE_KEY = "hk_trade_history_cache";
  const QUOTEX_HIST_ASSETS = [
    "EUR/USD", "EUR/USD (OTC)", "GBP/JPY", "GBP/JPY (OTC)", "GBP/USD", "GBP/USD (OTC)",
    "USD/JPY", "USD/JPY (OTC)", "AUD/USD", "AUD/USD (OTC)", "USD/CAD", "USD/CAD (OTC)",
    "USD/CHF", "USD/CHF (OTC)", "EUR/GBP", "EUR/GBP (OTC)", "EUR/JPY", "EUR/JPY (OTC)",
    "AUD/JPY", "AUD/JPY (OTC)", "NZD/USD", "NZD/USD (OTC)", "EUR/AUD", "EUR/CAD",
    "GBP/AUD", "GBP/CAD", "CHF/JPY", "CAD/JPY", "AUD/CAD", "AUD/CHF", "CAD/CHF",
    "EUR/CHF", "EUR/NZD", "GBP/CHF", "GBP/NZD", "NZD/JPY",
    "USD/BRL (OTC)", "USD/INR (OTC)", "USD/PKR (OTC)", "USD/BDT (OTC)", "USD/IDR (OTC)",
    "USD/TRY (OTC)", "USD/MXN (OTC)", "USD/ZAR (OTC)", "USD/NGN (OTC)", "USD/EGP (OTC)",
    "USD/ARS (OTC)", "USD/COP (OTC)", "USD/DZD (OTC)", "USD/PHP (OTC)",
    "Bitcoin (OTC)", "Ethereum (OTC)", "Litecoin (OTC)", "Ripple (OTC)", "Solana (OTC)",
    "Dogecoin (OTC)", "Cardano (OTC)", "BNB (OTC)", "TRON (OTC)", "Toncoin (OTC)",
    "Gold (OTC)", "Silver (OTC)", "UKBrent (OTC)", "USCrude (OTC)",
    "Apple (OTC)", "Microsoft (OTC)", "Tesla (OTC)", "Amazon (OTC)", "Meta (OTC)",
    "Boeing (OTC)", "Intel (OTC)", "Johnson & Johnson (OTC)", "McDonald's (OTC)",
    "Pfizer (OTC)", "American Express (OTC)", "NASDAQ 100", "S&P 500", "Dow Jones"
  ];
  let __qxHistRowTemplate = null;
  let __qxHistBannerHidden = false;
  let __qxHistTabClickBound = false;
  let __qxHistDeletedKeysMem = new Set();
  let __qxHistPanelObs = null;
  let __qxHistPanelObsTarget = null;
  let __qxHistObsTimer = null;

  function findTradeHistoryPanel() {
    const isVisible = (el) => {
      if (!el) return false;
      try {
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return false;
        const cs = getComputedStyle(el);
        return cs.display !== "none" && cs.visibility !== "hidden";
      } catch {
        return false;
      }
    };
    const knownAll = Array.from(document.querySelectorAll(".lCk9T, ._3OST, .N8Sxf, .B_UhK, .iqGvD"));
    const visibleKnown = knownAll.find(isVisible);
    if (visibleKnown) return visibleKnown;
    const orderIcons = Array.from(document.querySelectorAll("svg.icon-deal-list-orders"));
    for (const icon of orderIcons) {
      const panel = icon?.parentElement?.parentElement?.parentElement;
      if (isVisible(panel)) return panel;
    }
    if (knownAll.length) return knownAll[0];
    return orderIcons[0]?.parentElement?.parentElement?.parentElement || null;
  }
  let __qxMobileBriefcaseBound = false;
  function bindMobileBriefcaseTrigger() {
    if (__qxMobileBriefcaseBound) return;
    __qxMobileBriefcaseBound = true;
    document.addEventListener("click", (ev) => {
      try {
        const btn = ev.target && ev.target.closest ? ev.target.closest(".w2zSn, svg.icon-mobile-deal-list") : null;
        if (!btn) return;
        const run = () => {
          try { restoreTradeHistoryFromStorage(); } catch {}
          try { syncTradeHistoryEditMode(); } catch {}
        };
        setTimeout(run, 100);
        setTimeout(run, 380);
      } catch {}
    }, true);
  }
  function findTradeHistoryHeader(panel) {
    if (!panel) return null;
    const known = panel.querySelector(".rKhsq, .suzgY, .IT71b, .Y7MER, .TSgN1");
    if (known) return known;
    return panel.querySelector("svg.icon-deal-list-orders")?.parentElement?.parentElement || null;
  }
  function findTradeHistoryList(panel) {
    if (!panel) return null;
    const known = panel.querySelector(".yujeS, .IewmR, .wN3Yc");
    if (known) return known;
    const idxRow = panel.querySelector("[data-index]");
    return idxRow?.parentElement || null;
  }
  function findTradeHistoryBody(panel) {
    if (!panel) return null;
    const known = panel.querySelector(".b4i7W");
    if (known) return known;
    const hdr = findTradeHistoryHeader(panel);
    if (hdr) {
      let el = hdr.nextElementSibling;
      while (el) {
        if (el.tagName !== "BUTTON" && !el.hasAttribute("data-hk-history-ui")) return el;
        el = el.nextElementSibling;
      }
    }
    return null;
  }
  function findTradeHistoryCountEl(panel) {
    if (!panel) return null;
    const known = panel.querySelector(".rKhsq .biGPp, .suzgY .ntBBn, .IT71b .HCBYf, .Y7MER .XWEvH");
    if (known) return known;
    const hdr = findTradeHistoryHeader(panel);
    if (!hdr) return null;
    const firstTab = hdr.firstElementChild;
    return firstTab ? firstTab.querySelectorAll("div")[1] || null : null;
  }
  function loadTradeHistoryCache() {
    try {
      const raw = localStorage.getItem(TRADE_HISTORY_CACHE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (!parsed || typeof parsed !== "object") return { count: null, items: [], hiddenNative: [], nativeOverrides: {} };
      if (parsed.clearAllNative) {
        parsed.clearAllNative = false;
        parsed.count = null;
        try { localStorage.setItem(TRADE_HISTORY_CACHE_KEY, JSON.stringify(parsed)); } catch {}
      }
      if (!Array.isArray(parsed.items)) parsed.items = [];
      if (!Array.isArray(parsed.hiddenNative)) parsed.hiddenNative = [];
      if (__qxHistDeletedKeysMem.size > 0) {
        parsed.hiddenNative = Array.from(new Set([...parsed.hiddenNative, ...__qxHistDeletedKeysMem]));
      } else {
        parsed.hiddenNative.forEach((k) => __qxHistDeletedKeysMem.add(k));
      }
      if (!parsed.nativeOverrides || typeof parsed.nativeOverrides !== "object") parsed.nativeOverrides = {};
      return parsed;
    } catch { return { count: null, items: [], hiddenNative: Array.from(__qxHistDeletedKeysMem), nativeOverrides: {} }; }
  }
  function saveTradeHistoryCache(data) {
    if (data && Array.isArray(data.hiddenNative)) {
      __qxHistDeletedKeysMem = new Set(data.hiddenNative);
    }
    try { localStorage.setItem(TRADE_HISTORY_CACHE_KEY, JSON.stringify(data)); } catch {}
  }
  function escHistHtml(str) {
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function parseHistMoneyNum(str) {
    const n = parseFloat(String(str || "").replace(/[^0-9.-]/g, ""));
    return isNaN(n) ? 0 : n;
  }
  function isNativeDateHeader(el) {
    if (!el || el.nodeType !== 1) return false;
    const txt = (el.textContent || "").trim();
    return Boolean(txt) && !/[$€£₹]/.test(txt) && txt.length < 32;
  }
  function extractReactDealId(row) {
    try {
      const fk = Object.keys(row).find((k) => k.startsWith("__reactFiber") || k.startsWith("__reactInternalInstance"));
      if (fk) {
        let f = row[fk];
        for (let i = 0; i < 6 && f; i++) {
          const mp = f.memoizedProps || {};
          const candidates = [
            mp.deal && mp.deal.id,
            mp.order && mp.order.id,
            mp.item && mp.item.id,
            mp.trade && mp.trade.id,
            mp.data && mp.data.id,
            mp.deal && mp.deal.uid,
            mp.order && mp.order.uid,
            mp.id,
            mp.ticket,
            mp.dealId,
          ];
          for (const v of candidates) {
            if (typeof v === "string" && v.length >= 6) return v;
            if (typeof v === "number" && v >= 10000) return String(v);
          }
          f = f.return;
        }
      }
      const idMatch = (row.textContent || "").match(/\bID:\s*([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i);
      if (idMatch) return idMatch[1];
    } catch {}
    return null;
  }
  function getNativeRowKeys(row) {
    const keys = [];
    const dealId = extractReactDealId(row);
    if (dealId) keys.push("nat_id_" + dealId);
    if (row.dataset.hkNativeOverridden === "1" && row.dataset.hkNativeKey) {
      keys.push(row.dataset.hkNativeKey);
    } else {
      const clone = row.cloneNode(true);
      clone.querySelectorAll("[data-hk-history-ui]").forEach((el) => el.remove());
      const rawTxt = (clone.textContent || "").replace(/\s+/g, " ").trim();
      if (rawTxt) keys.push("nat_" + rawTxt.slice(0, 80));
      const d = extractNativeRowData(row);
      const sig = [d.asset, d.time, d.amount, d.profit].map((s) => String(s || "").replace(/\s+/g, "").toLowerCase()).join("|");
      if (sig && sig !== "|||") keys.push("nat_sig_" + sig);
    }
    return Array.from(new Set(keys));
  }
  function getNativeRowKey(row) {
    if (row.dataset.hkNativeOverridden === "1" && row.dataset.hkNativeKey) return row.dataset.hkNativeKey;
    const dealId = extractReactDealId(row);
    if (dealId) {
      const k = "nat_id_" + dealId;
      if (row.dataset.hkNativeKey !== k) row.dataset.hkNativeKey = k;
      return k;
    }
    const clone = row.cloneNode(true);
    clone.querySelectorAll("[data-hk-history-ui]").forEach((el) => el.remove());
    const key = "nat_" + (clone.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
    if (row.dataset.hkNativeKey !== key) row.dataset.hkNativeKey = key;
    return key;
  }
  function isNativeRowHidden(row, hiddenSet) {
    if (!hiddenSet || hiddenSet.size === 0) return false;
    if (row.dataset.hkNativeKey && hiddenSet.has(row.dataset.hkNativeKey)) return true;
    const keys = getNativeRowKeys(row);
    for (const k of keys) {
      if (hiddenSet.has(k)) return true;
    }
    return false;
  }
  function _formatQuotexAssetLabel(code) {
    const s = String(code || "").trim();
    if (!s) return "";
    if (s.includes("/") || /\(OTC\)/i.test(s)) return s;
    const isOtc = /_otc$/i.test(s);
    const base = s.replace(/_otc$/i, "");
    const pretty = /^[A-Z]{6}$/i.test(base) ? `${base.slice(0, 3).toUpperCase()}/${base.slice(3, 6).toUpperCase()}` : base;
    return isOtc ? `${pretty} (OTC)` : pretty;
  }
  function _formatDealDuration(deal, fallback) {
    try {
      const openTs = Number(deal?.openTimestamp);
      const closeTs = Number(deal?.closeTimestamp);
      if (Number.isFinite(openTs) && Number.isFinite(closeTs) && closeTs > openTs) {
        let secs = Math.round(closeTs - openTs);
        if (closeTs > 1e12 || openTs > 1e12) secs = Math.round((closeTs - openTs) / 1000);
        if (secs > 0 && secs < 86400) {
          const hh = String(Math.floor(secs / 3600)).padStart(2, "0");
          const mm = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
          const ss = String(secs % 60).padStart(2, "0");
          return `${hh}:${mm}:${ss}`;
        }
      }
    } catch {}
    return fallback || "00:01:00";
  }
  function extractNativeRowData(row) {
    const texts = [];
    const walk = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walk.nextNode())) {
      if (n.parentElement?.closest?.("[data-hk-history-ui]")) continue;
      const t = n.textContent.trim();
      if (t && t !== "✎" && t !== "✕") texts.push(t);
    }
    const domAsset = texts.find((t) => /[A-Z]{3}\/[A-Z]{3}|OTC|Bitcoin|Gold|Silver/i.test(t)) || texts[0] || "EUR/USD (OTC)";
    const domTime = texts.find((t) => /^\d{1,2}:\d{2}(:\d{2})?$/.test(t)) || "00:01:00";
    const domDuration = /^\d{2}:\d{2}:\d{2}$/.test(domTime) ? domTime : "00:01:00";
    const dealId = extractReactDealId(row);
    try {
      const store = _getQxReduxStore();
      const deals = store?.getState?.()?.deals;
      const deal = dealId && deals ? (deals.closedById?.[dealId] || deals.openedById?.[dealId]) : null;
      if (deal && typeof deal === "object") {
        const amt = Number(deal.amount);
        const amountNum = Number.isFinite(amt) && amt >= 0 ? amt : 0;
        const net = Number(deal.profit);
        const hasNet = Number.isFinite(net);
        const isWin = hasNet && net > 0;
        const totalReturn = isWin ? Number((amountNum + net).toFixed(2)) : (hasNet && net === 0 ? amountNum : 0);
        const returnPct = isWin && amountNum > 0 ? Math.max(0, Math.round((net / amountNum) * 100)) : 0;
        const duration = _formatDealDuration(deal, domDuration);
        const dir = Number(deal.command) === 1 ? "DOWN" : "UP";
        const rawTs = Number(deal.closeTimestamp || deal.openTimestamp || 0);
        const dealTs = rawTs > 0 ? (rawTs < 1e12 ? rawTs * 1000 : rawTs) : Date.now();
        return {
          id: deal.id || dealId,
          ts: dealTs,
          asset: _formatQuotexAssetLabel(deal.asset) || domAsset,
          time: duration,
          duration,
          direction: dir,
          amount: String(amountNum),
          amountNum,
          returnPct,
          totalReturn,
          netProfit: hasNet ? net : -amountNum,
          isWin,
          profit: isWin ? `+${totalReturn.toFixed(2)} $` : (hasNet && net === 0 ? `${totalReturn.toFixed(2)} $` : "0.00 $"),
        };
      }
    } catch {}
    const moneyVals = texts.filter((t) => /[$€£₹]|^[+-]?\d[\d,.]*\s*[$€£₹]?$/.test(t));
    const amountRaw = moneyVals[0] || "100";
    const profitRaw = moneyVals[1] || "0.00";
    const amountNum = Math.abs(parseHistMoneyNum(amountRaw)) || 0;
    const totalNum = Math.abs(parseHistMoneyNum(profitRaw));
    const isWin = totalNum > amountNum || (totalNum > 0 && String(profitRaw).trim().startsWith("+"));
    const returnPct = isWin && amountNum > 0 ? Math.max(0, Math.round(((totalNum - amountNum) / amountNum) * 100)) : 0;
    const totalReturn = totalNum > 0 ? Number(totalNum.toFixed(2)) : 0;
    const hasDown = Boolean(row.querySelector('svg.icon-arrow-down-circle, use[href*="arrow-down"], use[xlink\\:href*="arrow-down"], [class*="down"],[class*="red"],[class*="loss"],[style*="ef4444"],[style*="e05d54"]'));
    return {
      id: dealId || generateTradeUuid(),
      asset: domAsset,
      time: domDuration,
      duration: domDuration,
      direction: hasDown ? "DOWN" : "UP",
      amount: String(amountNum),
      amountNum,
      returnPct,
      totalReturn,
      isWin,
      profit: (isWin ? "+" : "") + totalReturn.toFixed(2) + " $",
    };
  }
  function generateTradeUuid() {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    } catch {}
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
  function applyNativeRowOverride(row, data) {
    const amtNum = Math.abs(parseHistMoneyNum(data.amountNum !== undefined ? data.amountNum : data.amount));
    const hasTotal = data.totalReturn !== undefined && data.totalReturn !== null && !isNaN(Number(data.totalReturn));
    const totalNum = hasTotal ? Number(data.totalReturn) : Math.abs(parseHistMoneyNum(data.profit));
    const isWin = data.isWin !== undefined ? Boolean(data.isWin) : totalNum > 0 && !String(data.profit || "").trim().startsWith("-");
    const durationText = data.duration || data.time || "";
    const amountText = data.amount !== undefined && /[$€£₹]/.test(String(data.amount)) ? String(data.amount) : `${amtNum} $`;
    const profitText = hasTotal ? (isWin ? `+${totalNum.toFixed(2)} $` : `0.00 $`) : String(data.profit || "0.00 $");
    row.dataset.hkNativeOverridden = "1";
    const textNodes = [];
    const walk = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walk.nextNode())) {
      if (n.parentElement?.closest?.("[data-hk-history-ui]")) continue;
      if (n.textContent.trim()) textNodes.push(n);
    }
    const assetNode = textNodes.find((tn) => /[A-Z]{3}\/[A-Z]{3}|OTC|Bitcoin|Gold|Silver/i.test(tn.textContent)) || textNodes[0];
    const timeNode = textNodes.find((tn) => /^\d{1,2}:\d{2}/.test(tn.textContent.trim()));
    const moneyNodes = textNodes.filter((tn) => /[$€£₹]|^[+-]?\d[\d,.]*$/.test(tn.textContent.trim()));
    const amountNode = moneyNodes[0];
    const profitNode = moneyNodes[1] || moneyNodes[0];
    if (assetNode && data.asset) assetNode.textContent = data.asset;
    if (timeNode && durationText) timeNode.textContent = durationText;
    if (amountNode && amountText && amountNode !== profitNode) amountNode.textContent = amountText;
    if (profitNode && profitText) {
      profitNode.textContent = profitText;
      if (profitNode.parentElement) profitNode.parentElement.style.color = isWin ? "#0faf59" : "#ef4444";
    }
    if (data.direction) {
      const isDown = String(data.direction).toUpperCase() === "DOWN";
      const targetSvgCls = isDown ? "icon-arrow-down-circle" : "icon-arrow-up-circle";
      const otherSvgCls = isDown ? "icon-arrow-up-circle" : "icon-arrow-down-circle";
      const targetHref = isDown ? "#icon-arrow-down-circle" : "#icon-arrow-up-circle";
      row.querySelectorAll("svg.icon-arrow-up-circle, svg.icon-arrow-down-circle").forEach((svg) => {
        svg.classList.remove(otherSvgCls);
        svg.classList.add(targetSvgCls);
        svg.style.color = isDown ? "#ef4444" : "#0faf59";
        const useEl = svg.querySelector("use");
        if (useEl) {
          const h = useEl.getAttribute("href");
          const xh = useEl.getAttribute("xlink:href");
          if (h) useEl.setAttribute("href", h.replace(/#icon-arrow-(?:up|down)-circle/, targetHref));
          if (xh) useEl.setAttribute("xlink:href", xh.replace(/#icon-arrow-(?:up|down)-circle/, targetHref));
        }
        const wrap = svg.parentElement;
        if (wrap) {
          if (wrap.classList.contains("RSRCh") || wrap.classList.contains("v2LRF")) {
            wrap.classList.remove(isDown ? "RSRCh" : "v2LRF");
            wrap.classList.add(isDown ? "v2LRF" : "RSRCh");
          }
          wrap.style.color = isDown ? "#ef4444" : "#0faf59";
        }
      });
      row.querySelectorAll(".hk-hr-dir, span, div").forEach((el) => {
        if (el.closest?.("[data-hk-history-ui]") || el.children.length > 0) return;
        const t = (el.textContent || "").trim();
        if (t === "▲" || t === "▼" || t === "↑" || t === "↓") {
          el.textContent = t === "↑" || t === "↓" ? (isDown ? "↓" : "↑") : (isDown ? "▼" : "▲");
          el.style.color = isDown ? "#ef4444" : "#0faf59";
        }
      });
    }
  }
  function captureNativeHistTemplate(list) {
    if (__qxHistRowTemplate || !list) return;
    const candidate = Array.from(list.children).find(
      (c) => c.nodeType === 1 && !c.classList.contains("hk-hist-row") && !c.hasAttribute("data-hk-history-ui") && !isNativeDateHeader(c) && /[$€£₹]/.test(c.textContent || ""),
    );
    if (candidate) {
      const clone = candidate.cloneNode(true);
      clone.querySelectorAll("[data-hk-history-ui]").forEach((el) => el.remove());
      delete clone.dataset.hkHistoryBound;
      delete clone.dataset.hkNativeKey;
      delete clone.dataset.hkNativeOverridden;
      clone.classList.remove("hk-hist-hidden");
      __qxHistRowTemplate = clone;
    }
  }
  function buildTradeHistoryRowEl(item) {
    if (__qxHistRowTemplate) {
      const row = __qxHistRowTemplate.cloneNode(true);
      row.classList.add("hk-hist-row");
      row.dataset.hkHistId = item.id;
      row.style.position = "relative";
      row.style.top = "auto";
      row.style.left = "auto";
      row.style.transform = "none";
      applyNativeRowOverride(row, item);
      return row;
    }
    const row = document.createElement("div");
    row.className = "hk-hist-row";
    row.dataset.hkHistId = item.id;
    const isWin = item.isWin !== false && !String(item.profit || "").trim().startsWith("-");
    const dirUp = String(item.direction || "UP").toUpperCase() !== "DOWN";
    row.style.cssText =
      "position:relative;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;margin:2px 2px;border-radius:7px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);font-size:11px;line-height:1.25;color:#e6edf3;box-sizing:border-box;";
    row.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:1px;min-width:0;flex:1;">
        <div style="display:flex;align-items:center;gap:4px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
          <span style="color:${dirUp ? "#0faf59" : "#ef4444"};font-size:9px;flex-shrink:0;">${dirUp ? "▲" : "▼"}</span>
          <span class="hk-hr-asset" style="overflow:hidden;text-overflow:ellipsis;">${escHistHtml(item.asset || "EUR/USD (OTC)")}</span>
        </div>
        <div style="font-size:10px;color:#8b98a5;" class="hk-hr-time">${escHistHtml(item.time || "12:00")}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:1px;flex-shrink:0;">
        <div style="font-weight:800;color:${isWin ? "#0faf59" : "#ef4444"};" class="hk-hr-profit">${escHistHtml(item.profit || "+$0.00")}</div>
        <div style="font-size:10px;color:#8b98a5;" class="hk-hr-amount">${escHistHtml(item.amount || "$0")}</div>
      </div>
    `;
    return row;
  }
  function getCustomHistoryContainer(panel) {
    if (!panel) return null;
    const list = findTradeHistoryList(panel);
    const body = findTradeHistoryBody(panel);
    const existing = panel.querySelector(".hk-hist-custom-list");
    if (list && list.parentElement) {
      const parent = list.parentElement;
      if (existing && existing.parentElement === parent) return existing;
      const box = existing || document.createElement("div");
      box.className = "hk-hist-custom-list";
      parent.insertBefore(box, list);
      return box;
    }
    if (body) {
      if (existing && existing.parentElement === body) return existing;
      const box = existing || document.createElement("div");
      box.className = "hk-hist-custom-list";
      body.insertBefore(box, body.firstChild);
      return box;
    }
    return existing || null;
  }
  function syncTradeHistoryToAnalytics(forceCache) {
    try {
      const cache = forceCache || loadTradeHistoryCache();
      const hiddenSet = new Set(cache.hiddenNative || []);
      const hiddenIds = new Set();
      hiddenSet.forEach((k) => { if (typeof k === "string" && k.startsWith("nat_id_")) hiddenIds.add(k.slice(7)); });
      const overrides = cache.nativeOverrides || {};
      const combined = [];
      const seenIds = new Set();
      const pushUnique = (item) => {
        if (!item) return;
        const id = item.id ? String(item.id) : "";
        if (id && (hiddenIds.has(id) || seenIds.has(id))) return;
        if (id) seenIds.add(id);
        combined.push(item);
      };
      (Array.isArray(cache.items) ? cache.items : []).forEach(pushUnique);
      let gotReduxDeals = false;
      try {
        const store = _getQxReduxStore();
        const deals = store?.getState?.()?.deals;
        if (deals && Array.isArray(deals.closedIds) && deals.closedById) {
          gotReduxDeals = true;
          deals.closedIds.forEach((id) => {
            if (hiddenIds.has(id)) return;
            const ov = overrides["nat_id_" + id];
            const d = deals.closedById[id];
            const rawTs = Number(d?.closeTimestamp || d?.openTimestamp || 0);
            const dealTs = rawTs > 0 ? (rawTs < 1e12 ? rawTs * 1000 : rawTs) : 0;
            if (ov) {
              pushUnique({ ...ov, id, ts: Number(ov.ts) > 0 ? Number(ov.ts) : (dealTs || Date.now()) });
              return;
            }
            if (!d || typeof d !== "object") return;
            const amt = Number(d.amount) || 0;
            const net = Number(d.profit) || 0;
            const isWin = net > 0;
            const totalReturn = isWin ? Number((amt + net).toFixed(2)) : (net === 0 ? amt : 0);
            pushUnique({
              id,
              ts: dealTs || Date.now(),
              asset: _formatQuotexAssetLabel(d.asset) || "EUR/USD (OTC)",
              amountNum: amt,
              returnPct: isWin && amt > 0 ? Math.max(0, Math.round((net / amt) * 100)) : 0,
              duration: _formatDealDuration(d, "00:01:00"),
              totalReturn,
              netProfit: net,
              isWin,
              profit: isWin ? `+${totalReturn.toFixed(2)} $` : "0.00 $",
            });
          });
        }
      } catch {}
      Object.entries(overrides)
        .filter(([k]) => !hiddenSet.has(k))
        .forEach(([k, v]) => {
          const ovId = k.startsWith("nat_id_") ? k.slice(7) : (v && v.id);
          pushUnique(ovId ? { ...v, id: ovId } : v);
        });
      if (!gotReduxDeals) {
        const panel = findTradeHistoryPanel();
        const listEl = findTradeHistoryList(panel);
        if (listEl) {
          Array.from(listEl.children).forEach((row) => {
            if (row.nodeType !== 1 || row.classList.contains("hk-hist-row") || row.hasAttribute("data-hk-history-ui") || row.classList.contains("hk-hist-hidden") || isNativeDateHeader(row)) return;
            const key = getNativeRowKey(row);
            if (!isNativeRowHidden(row, hiddenSet) && !overrides[key]) pushUnique(extractNativeRowData(row));
          });
        }
      }
      const now = Date.now();
      const synced = combined.map((item, idx) => {
        const amount = Math.abs(parseHistMoneyNum(item.amountNum !== undefined ? item.amountNum : item.amount));
        let netProfit = 0;
        if (typeof item.netProfit === "number" && !isNaN(item.netProfit)) {
          netProfit = item.netProfit;
        } else if (item.totalReturn !== undefined && item.totalReturn !== null && !isNaN(Number(item.totalReturn))) {
          const tot = Number(item.totalReturn);
          netProfit = tot > 0 ? Number((tot - amount).toFixed(2)) : -amount;
        } else {
          const rawP = parseHistMoneyNum(item.profit);
          netProfit = rawP > amount && amount > 0 ? Number((rawP - amount).toFixed(2)) : rawP;
        }
        const isWin = item.isWin !== undefined ? Boolean(item.isWin) && netProfit > 0 : netProfit > 0;
        return {
          id: item.id || generateTradeUuid(),
          ts: Number(item.ts) > 0 ? Number(item.ts) : now - idx * 60000,
          asset: item.asset || "EUR/USD (OTC)",
          amount,
          returnPct: item.returnPct !== undefined ? Number(item.returnPct) : (amount > 0 && netProfit > 0 ? Math.round((netProfit / amount) * 100) : 0),
          duration: item.duration || item.time || "00:01:00",
          totalReturn: item.totalReturn !== undefined ? Number(item.totalReturn) : (isWin ? Number((amount + netProfit).toFixed(2)) : 0),
          profit: netProfit,
          isWin,
        };
      });
      localStorage.setItem("hk_recorded_trades", JSON.stringify(synced));
      fixBrokerAnalytics();
    } catch {}
  }
  function ensureTradeHistoryStyles() {
    if (document.getElementById("__qx_hist_styles__")) return;
    const head = document.head || document.documentElement;
    if (!head) return;
    const st = document.createElement("style");
    st.id = "__qx_hist_styles__";
    st.textContent =
      ".hk-hist-hidden,.hk-hist-empty-hidden{display:none!important;}" +
      ".hk-hist-custom-list{display:flex;flex-direction:column;gap:2px;width:100%;box-sizing:border-box;padding:0;}" +
      ".hk-hist-edit-on [data-index]:has(> .j3EDe),.hk-hist-edit-on [data-index]:has(svg.icon-arrow-up-circle,svg.icon-arrow-down-circle),.hk-hist-edit-on [data-hk-history-bound]{padding-bottom:28px!important;box-sizing:border-box!important;}" +
      "[data-hk-history-bound]{overflow:visible!important;}" +
      ".hk-hist-row-actions{display:flex;align-items:center;gap:6px;position:absolute;left:24px;bottom:4px;height:22px;margin:0;padding:0;box-sizing:border-box;z-index:20;}" +
      ".hk-hist-btn-edit,.hk-hist-btn-del{width:34px;height:22px;border-radius:6px;border:none;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;padding:0;transition:filter 0.14s ease,transform 0.1s ease;}" +
      ".hk-hist-btn-edit{background:#2196f3;box-shadow:0 1px 4px rgba(33,150,243,0.4);}" +
      ".hk-hist-btn-del{background:#d93f4b;box-shadow:0 1px 4px rgba(217,63,75,0.4);}" +
      ".hk-hist-btn-edit:hover,.hk-hist-btn-del:hover{filter:brightness(1.12);}" +
      ".hk-hist-btn-edit:active,.hk-hist-btn-del:active{transform:scale(0.95);}" +
      ".hk-hist-add-btn{width:24px;height:24px;border-radius:7px;border:1px solid #5fe2a7;background:linear-gradient(180deg,#65e7ae 0%,#2ecc71 100%);color:#061a0f;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;margin:0;box-shadow:0 1px 6px rgba(46,204,113,0.45);transition:filter 0.14s ease,transform 0.1s ease;z-index:25;}" +
      ".hk-hist-add-btn:hover{filter:brightness(1.1);}" +
      ".hk-hist-add-btn:active{transform:scale(0.93);}" +
      ".hk-hist-add-btn--row{position:absolute;right:8px;top:50%;transform:translateY(-50%);}" +
      ".hk-hist-add-btn--row:active{transform:translateY(-50%) scale(0.93);}" +
      ".hk-hist-add-btn--fallback{position:absolute;right:6px;top:50%;transform:translateY(-50%);z-index:25;}" +
      ".TSgN1:has(> .hk-hist-add-btn--fallback){padding-right:34px!important;box-sizing:border-box!important;}" +
      ".hk-hist-mini-chart{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;border-radius:12px!important;pointer-events:none!important;z-index:2!important;display:block!important;}" +
      '.hk-pay-toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;margin-bottom:12px;border-radius:12px;background:linear-gradient(180deg,#161d24 0%,#0e1318 100%);border:1.5px solid #2ecc71;box-shadow:0 4px 18px rgba(46,204,113,0.18);color:#e6edf3;font-family:"DM Sans",sans-serif;font-size:12px;}' +
      ".hk-pay-toolbar-badge{display:inline-flex;align-items:center;gap:6px;font-weight:800;color:#65e7ae;text-transform:uppercase;letter-spacing:0.6px;font-size:11px;}" +
      ".hk-pay-add-btn{padding:6px 12px;border-radius:8px;border:1px solid #5fe2a7;background:linear-gradient(180deg,#65e7ae 0%,#2ecc71 100%);color:#061a0f;font-weight:900;font-size:11px;cursor:pointer;}" +
      ".hk-pay-icon-btn{width:26px;height:26px;border-radius:7px;border:1px solid rgba(255,255,255,0.14);background:#182028;color:#cbd5e1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:12px;transition:all 0.15s ease;padding:0;}" +
      ".hk-pay-icon-btn:hover{border-color:#2ecc71;color:#65e7ae;transform:translateY(-1px);}" +
      ".hk-pay-icon-btn.hk-pay-del:hover{border-color:#ef4444;color:#f87171;}";
    head.appendChild(st);
  }
  function buildRandomTradeDraft() {
    const amounts = [25, 50, 100, 150, 200, 250, 500];
    const durations = ["00:01:00", "00:01:01", "00:02:00", "00:03:00", "00:05:00"];
    const asset = QUOTEX_HIST_ASSETS[Math.floor(Math.random() * QUOTEX_HIST_ASSETS.length)] || "EUR/USD (OTC)";
    const amountNum = amounts[Math.floor(Math.random() * amounts.length)];
    const returnPct = 75 + Math.floor(Math.random() * 19);
    const duration = durations[Math.floor(Math.random() * durations.length)];
    const totalReturn = Number((amountNum * (1 + returnPct / 100)).toFixed(2));
    const direction = Math.random() < 0.5 ? "UP" : "DOWN";
    return {
      id: generateTradeUuid(),
      asset,
      time: duration,
      duration,
      direction,
      amount: `${amountNum} $`,
      amountNum,
      returnPct,
      totalReturn,
      netProfit: Number((totalReturn - amountNum).toFixed(2)),
      isWin: true,
      profit: `+${totalReturn.toFixed(2)} $`,
      ts: Date.now(),
    };
  }
  function openTradeHistoryForm(existingItem, onSave, opts) {
    document.querySelectorAll(".hk-hist-modal-backdrop").forEach((p) => p.remove());
    const isNew = Boolean(opts && opts.isNew);
    const backdrop = document.createElement("div");
    backdrop.className = "hk-hist-modal-backdrop";
    backdrop.setAttribute("data-hk-history-ui", "1");
    backdrop.style.cssText =
      "position:fixed;inset:0;z-index:2147483647;background:rgba(4,7,10,0.78);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;";
    const base = existingItem || {};
    const initId = base.id && !/^hkh_/.test(String(base.id)) ? String(base.id) : generateTradeUuid();
    const initAsset = base.asset || "USD/EGP (OTC)";
    const initAmt = Math.abs(parseHistMoneyNum(base.amountNum !== undefined ? base.amountNum : base.amount)) || 100;
    const initPct =
      base.returnPct !== undefined && !isNaN(Number(base.returnPct))
        ? Number(base.returnPct)
        : (() => {
            const p = Math.abs(parseHistMoneyNum(base.totalReturn !== undefined ? base.totalReturn : base.profit));
            return initAmt > 0 && p > initAmt ? Math.round(((p - initAmt) / initAmt) * 100) : 0;
          })();
    const initDuration = base.duration || (/^\d{2}:\d{2}:\d{2}$/.test(base.time || "") ? base.time : "00:01:01");
    const initDir = String(base.direction || "UP").toUpperCase() === "DOWN" ? "DOWN" : "UP";
    const calcTotal = (a, pct) => (a > 0 && Number.isFinite(pct) && pct > 0 ? a * (1 + pct / 100) : 0);
    const hasBaseTotal = base.totalReturn !== undefined && base.totalReturn !== null && !isNaN(Number(base.totalReturn));
    const initTotal = hasBaseTotal ? Number(base.totalReturn) : calcTotal(initAmt, initPct);
    const assetOptions = QUOTEX_HIST_ASSETS.includes(initAsset) ? QUOTEX_HIST_ASSETS : [initAsset, ...QUOTEX_HIST_ASSETS];
    const modal = document.createElement("div");
    modal.style.cssText =
      'width:340px;max-width:100%;max-height:92vh;overflow-y:auto;background:linear-gradient(180deg,#141a20 0%,#0b1014 100%);border:1.5px solid #2ecc71;border-radius:18px;padding:18px 16px 16px;box-shadow:0 24px 60px rgba(0,0,0,0.92),0 0 24px rgba(46,204,113,0.18);color:#e6edf3;font-family:"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;';
    const inputStyle =
      "width:100%;height:42px;padding:0 12px;border-radius:10px;border:1.5px solid #25303b;background:#070b0e;color:#ffffff;font-size:13px;font-weight:700;box-sizing:border-box;outline:none;-webkit-appearance:none;";
    const selectStyle =
      `${inputStyle}appearance:none;padding-right:36px;cursor:pointer;`;
    const labelStyle =
      "display:block;font-size:10px;font-weight:800;color:#8595a5;margin-bottom:5px;text-transform:uppercase;letter-spacing:0.6px;";
    modal.innerHTML =
      `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">` +
      `<div style="font-size:13px;font-weight:900;color:#65e7ae;letter-spacing:0.3px;">${isNew ? "Add Trade Record" : "Edit Trade Record"}</div>` +
      `<button type="button" class="hk-hf-close" aria-label="Close" style="width:28px;height:28px;border-radius:50%;border:1.5px solid #33404d;background:#182028;color:#cbd5e1;cursor:pointer;font-size:12px;font-weight:900;">✕</button>` +
      `</div>` +
      `<div><input type="text" class="hk-hf-id" value="${escHistHtml(initId)}" style="${inputStyle}font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;"/></div>` +
      `<div><label style="${labelStyle}">TRADING PAIR</label><div style="position:relative;"><select class="hk-hf-asset" style="${selectStyle}">${assetOptions.map((a) => `<option value="${escHistHtml(a)}"${a === initAsset ? " selected" : ""} style="background:#0b1014;color:#ffffff;">${escHistHtml(a)}</option>`).join("")}</select><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none;" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></div></div>` +
      `<div><label style="${labelStyle}">DIRECTION</label><div style="position:relative;"><select class="hk-hf-dir" style="${selectStyle}color:${initDir === "DOWN" ? "#ef4444" : "#0faf59"};"><option value="UP"${initDir === "UP" ? " selected" : ""} style="background:#0b1014;color:#0faf59;">UP (Green ↑)</option><option value="DOWN"${initDir === "DOWN" ? " selected" : ""} style="background:#0b1014;color:#ef4444;">DOWN (Red ↓)</option></select><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none;" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></div></div>` +
      `<div><label style="${labelStyle}">INVESTMENT AMOUNT</label><input type="number" step="any" inputmode="decimal" class="hk-hf-amount" value="${escHistHtml(initAmt)}" style="${inputStyle}"/></div>` +
      `<div><label style="${labelStyle}">RETURN PERCENTAGE (%)</label><input type="number" step="any" inputmode="decimal" class="hk-hf-pct" value="${escHistHtml(initPct)}" style="${inputStyle}"/></div>` +
      `<div><label style="${labelStyle}">DURATION (HH:MM:SS)</label><input type="text" class="hk-hf-duration" value="${escHistHtml(initDuration)}" placeholder="00:01:01" style="${inputStyle}"/></div>` +
      `<div><label style="${labelStyle}">TOTAL RETURN (CALCULATED AUTOMATICALLY)</label><input type="text" class="hk-hf-total" value="${initTotal.toFixed(2)}" readonly style="${inputStyle}color:#65e7ae;background:#0a1015;border-color:rgba(46,204,113,0.4);"/></div>` +
      `<div style="border-top:1px solid rgba(255,255,255,0.08);padding-top:12px;display:flex;flex-direction:column;gap:8px;">` +
      `<button type="button" class="hk-hf-cancel" style="width:100%;height:42px;border-radius:10px;border:1.5px solid #2d3640;background:#10151b;color:#e6edf3;font-size:12px;font-weight:800;letter-spacing:0.6px;text-transform:uppercase;cursor:pointer;">CANCEL</button>` +
      `<button type="button" class="hk-hf-save" style="width:100%;height:42px;border-radius:10px;border:1.5px solid #5fe2a7;background:linear-gradient(180deg,#65e7ae 0%,#2ecc71 48%,#188d4e 100%);color:#061a0f;font-size:12px;font-weight:900;letter-spacing:0.6px;text-transform:uppercase;box-shadow:0 4px 16px rgba(46,204,113,0.38);cursor:pointer;">${isNew ? "ADD TRADE" : "SAVE CHANGES"}</button>` +
      `</div>`;
    backdrop.appendChild(modal);
    const dirSelect = modal.querySelector(".hk-hf-dir");
    const syncDirColor = () => {
      if (dirSelect) dirSelect.style.color = dirSelect.value === "DOWN" ? "#ef4444" : "#0faf59";
    };
    if (dirSelect) dirSelect.addEventListener("change", syncDirColor);
    const amtInput = modal.querySelector(".hk-hf-amount");
    const pctInput = modal.querySelector(".hk-hf-pct");
    const totalInput = modal.querySelector(".hk-hf-total");
    const recomputeTotal = () => {
      const a = parseFloat(amtInput.value) || 0;
      const pct = parseFloat(pctInput.value);
      totalInput.value = calcTotal(a, pct).toFixed(2);
    };
    amtInput.addEventListener("input", recomputeTotal);
    amtInput.addEventListener("change", recomputeTotal);
    pctInput.addEventListener("input", recomputeTotal);
    pctInput.addEventListener("change", recomputeTotal);
    const close = () => backdrop.remove();
    backdrop.addEventListener("click", (ev) => { if (ev.target === backdrop) close(); });
    modal.querySelector(".hk-hf-close").addEventListener("click", close);
    modal.querySelector(".hk-hf-cancel").addEventListener("click", close);
    const save = () => {
      const tradeId = modal.querySelector(".hk-hf-id").value.trim() || generateTradeUuid();
      const asset = modal.querySelector(".hk-hf-asset").value.trim() || "USD/EGP (OTC)";
      const amountNum = Math.max(0, parseFloat(amtInput.value) || 0);
      const returnPct = parseFloat(pctInput.value);
      const safePct = Number.isFinite(returnPct) ? returnPct : 0;
      const duration = modal.querySelector(".hk-hf-duration").value.trim() || "00:01:00";
      const direction = (dirSelect && dirSelect.value === "DOWN") ? "DOWN" : "UP";
      const totalReturn = Number(calcTotal(amountNum, safePct).toFixed(2));
      const isWin = totalReturn > 0;
      const netProfit = isWin ? Number((totalReturn - amountNum).toFixed(2)) : -amountNum;
      onSave({
        id: tradeId,
        asset,
        time: duration,
        duration,
        direction,
        amount: `${amountNum} $`,
        amountNum,
        returnPct: safePct,
        totalReturn,
        netProfit,
        profit: isWin ? `+${totalReturn.toFixed(2)} $` : `0.00 $`,
        isWin,
        ts: base.ts || Date.now(),
      });
      close();
    };
    modal.querySelector(".hk-hf-save").addEventListener("click", save);
    modal.addEventListener("keydown", (ev) => { if (ev.key === "Escape") close(); else if (ev.key === "Enter" && (ev.target.tagName === "INPUT" || ev.target.tagName === "SELECT")) save(); });
    (document.body || document.documentElement).appendChild(backdrop);
  }
  function _parseDurationSecs(str) {
    const m = String(str || "").trim().match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
    if (!m) return 60;
    if (m[3] !== undefined) return Math.max(1, Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]));
    return Math.max(1, Number(m[1]) * 60 + Number(m[2]));
  }
  function _formatDealSqlTime(tsMs) {
    const d = new Date(tsMs);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())}`;
  }
  function _buildReduxCustomDeal(item, templateDeal) {
    const amt = Math.abs(parseHistMoneyNum(item.amountNum !== undefined ? item.amountNum : item.amount));
    const hasTotal = item.totalReturn !== undefined && item.totalReturn !== null && !isNaN(Number(item.totalReturn));
    const total = hasTotal ? Number(item.totalReturn) : Math.abs(parseHistMoneyNum(item.profit));
    const isWin = item.isWin !== undefined ? Boolean(item.isWin) : total > 0 && !String(item.profit || "").trim().startsWith("-");
    const netProfit = typeof item.netProfit === "number" && !isNaN(item.netProfit)
      ? item.netProfit
      : (isWin ? Number((total - amt).toFixed(2)) : -amt);
    const closeMs = Number(item.ts) > 0 ? Number(item.ts) : Date.now();
    const durSecs = _parseDurationSecs(item.duration || item.time || "00:01:00");
    const openMs = closeMs - durSecs * 1000;
    const isDown = String(item.direction || "UP").toUpperCase() === "DOWN";
    const base = templateDeal && typeof templateDeal === "object" ? Object.assign({}, templateDeal) : {
      refundTime: null,
      refundTimestamp: null,
      uid: 0,
      percentLoss: 100,
      openPrice: 1.0,
      isDemo: 1,
      currency: "USD",
      isCopySignal: false,
    };
    const openPrice = Number(base.openPrice) > 0 ? Number(base.openPrice) : 1.0;
    return Object.assign(base, {
      id: item.id || generateTradeUuid(),
      asset: _toQuotexAssetCode(item.asset, base.asset || "USDCAD_otc"),
      amount: amt,
      profit: netProfit,
      percentProfit: item.returnPct !== undefined && !isNaN(Number(item.returnPct)) ? Number(item.returnPct) : 0,
      command: isDown ? 1 : 0,
      openTimestamp: Math.floor(openMs / 1000),
      closeTimestamp: Math.floor(closeMs / 1000),
      openTime: _formatDealSqlTime(openMs),
      closeTime: _formatDealSqlTime(closeMs),
      openPrice,
      closePrice: Number((openPrice + (isDown ? -0.0005 : 0.0005) * (isWin ? 1 : -1)).toFixed(5)),
    });
  }
  function createTradeHistoryAddBtn(modifierClass) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `hk-hist-add-btn ${modifierClass || ""}`.trim();
    btn.setAttribute("data-hk-history-ui", "1");
    btn.title = "Add Trade";
    btn.setAttribute("aria-label", "Add Trade");
    btn.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
    ["pointerdown", "mousedown", "touchstart", "click"].forEach((evt) => {
      btn.addEventListener(evt, (ev) => ev.stopPropagation(), false);
    });
    btn.addEventListener("click", (e) => {
      e.preventDefault(); e.stopPropagation();
      openTradeHistoryForm(
        buildRandomTradeDraft(),
        (created) => {
          const cache = loadTradeHistoryCache();
          cache.items = Array.isArray(cache.items) ? [created, ...cache.items] : [created];
          cache.clearAllNative = false;
          saveTradeHistoryCache(cache);
          syncReduxDealsFilter(cache);
          restoreTradeHistoryFromStorage();
          syncTradeHistoryToAnalytics(cache);
          syncTradeHistoryEditMode();
        },
        { isNew: true },
      );
    });
    return btn;
  }
  function syncTradeHistoryAddButton(panel, listEl) {
    const dateHdr = listEl
      ? Array.from(listEl.children).find((c) => c.nodeType === 1 && !c.hasAttribute("data-hk-history-ui") && isNativeDateHeader(c))
      : null;
    if (dateHdr) {
      panel.querySelectorAll(".hk-hist-add-btn--fallback").forEach((el) => el.remove());
      if (!dateHdr.querySelector(":scope > .hk-hist-add-btn")) {
        try {
          if (getComputedStyle(dateHdr).position === "static") {
            dateHdr.style.position = "relative";
            dateHdr.dataset.hkHistoryPos = "1";
          }
        } catch {}
        dateHdr.appendChild(createTradeHistoryAddBtn("hk-hist-add-btn--row"));
      }
      return;
    }
    panel.querySelectorAll(".hk-hist-add-btn--row").forEach((el) => el.remove());
    const hdr = findTradeHistoryHeader(panel);
    if (hdr && !hdr.querySelector(":scope > .hk-hist-add-btn--fallback")) {
      try {
        if (getComputedStyle(hdr).position === "static") {
          hdr.style.position = "relative";
          hdr.dataset.hkHistoryPos = "1";
        }
      } catch {}
      hdr.appendChild(createTradeHistoryAddBtn("hk-hist-add-btn--fallback"));
    }
  }
  function _toQuotexAssetCode(label, fallback) {
    const s = String(label || "").trim();
    if (!s) return fallback || "";
    const isOtc = /\(otc\)/i.test(s) || /_otc$/i.test(s);
    const cleaned = s.replace(/\(otc\)/gi, "").replace(/_otc$/i, "").replace(/[^a-z0-9]/gi, "").toUpperCase();
    if (!cleaned) return fallback || s;
    return isOtc ? cleaned + "_otc" : cleaned;
  }
  function _getQxDealsFilterMaps(cache) {
    const hiddenIds = new Set();
    const overrideById = {};
    const hiddenArr = Array.isArray(cache?.hiddenNative) ? cache.hiddenNative : [];
    for (const k of hiddenArr) {
      if (typeof k === "string" && k.startsWith("nat_id_")) hiddenIds.add(k.slice(7));
    }
    const ovObj = cache?.nativeOverrides || {};
    for (const [k, v] of Object.entries(ovObj)) {
      if (k.startsWith("nat_id_") && v && typeof v === "object") {
        const id = k.slice(7);
        if (!hiddenIds.has(id)) overrideById[id] = v;
      }
    }
    return { hiddenIds, overrideById };
  }
  function _isDealInRedux(dealId) {
    if (!dealId) return false;
    try {
      const store = _getQxReduxStore();
      if (!store) return false;
      const orig = store.__hkOrigGetState || store.getState;
      const d = orig.call(store)?.deals;
      if (d && ((d.closedById && Object.prototype.hasOwnProperty.call(d.closedById, dealId)) || (d.openedById && Object.prototype.hasOwnProperty.call(d.openedById, dealId)))) {
        return true;
      }
      const custom = store.__hkDealsState?.customItems;
      return Array.isArray(custom) && custom.some((c) => c && c.id === dealId);
    } catch {
      return false;
    }
  }
  let __qxDealsFilterSig = "";
  function syncReduxDealsFilter(forceCache) {
    try {
      const store = _getQxReduxStore();
      if (!store || typeof store.getState !== "function" || typeof store.dispatch !== "function") return false;
      const cache = forceCache || loadTradeHistoryCache();
      const { hiddenIds, overrideById } = _getQxDealsFilterMaps(cache);
      const customItems = Array.isArray(cache?.items) ? cache.items.filter((it) => it && it.id && !hiddenIds.has(it.id)) : [];
      if (!store.__hkDealsWrapped) {
        const rawCheck = store.getState()?.deals;
        if (!rawCheck || !Array.isArray(rawCheck.closedIds) || !Array.isArray(rawCheck.openedIds)) return false;
        const origGetState = store.getState.bind(store);
        store.__hkOrigGetState = origGetState;
        store.__hkDealsWrapped = true;
        store.__hkDealsState = { hiddenIds: new Set(), overrideById: {}, customItems: [], rev: 0 };
        let lastRaw = null, lastRev = -1, lastWrapped = null;
        store.getState = function () {
          const rs = origGetState();
          if (!rs || !rs.deals) return rs;
          const st = store.__hkDealsState;
          if (rs === lastRaw && st.rev === lastRev) return lastWrapped;
          lastRaw = rs; lastRev = st.rev;
          const h = st.hiddenIds;
          const ov = st.overrideById;
          const custom = Array.isArray(st.customItems) ? st.customItems : [];
          const ovKeys = Object.keys(ov);
          if (h.size === 0 && ovKeys.length === 0 && custom.length === 0) { lastWrapped = rs; return rs; }
          const d = rs.deals;
          let cIds = Array.isArray(d.closedIds) ? d.closedIds.filter((id) => !h.has(id)) : [];
          const oIds = Array.isArray(d.openedIds) ? d.openedIds.filter((id) => !h.has(id)) : d.openedIds;
          let closedById = d.closedById;
          let openedById = d.openedById;
          let cCloned = false, oCloned = false;
          if (custom.length > 0) {
            const firstKey = d.closedIds && d.closedIds[0];
            const tpl = (firstKey && closedById && closedById[firstKey]) || null;
            const cSet = new Set(cIds);
            const prepend = [];
            for (const item of custom) {
              if (!item || !item.id || h.has(item.id)) continue;
              if (!cCloned) { closedById = Object.assign({}, closedById); cCloned = true; }
              closedById[item.id] = _buildReduxCustomDeal(item, tpl);
              if (!cSet.has(item.id)) { prepend.push(item.id); cSet.add(item.id); }
            }
            if (prepend.length > 0) cIds = [...prepend, ...cIds];
          }
          if (ovKeys.length > 0) {
            for (const id of ovKeys) {
              const item = ov[id];
              const apply = (origDeal) => {
                const amt = Math.abs(parseHistMoneyNum(item.amountNum !== undefined ? item.amountNum : item.amount));
                const hasTotal = item.totalReturn !== undefined && item.totalReturn !== null && !isNaN(Number(item.totalReturn));
                const total = hasTotal ? Number(item.totalReturn) : Math.abs(parseHistMoneyNum(item.profit));
                const isWin = item.isWin !== undefined ? Boolean(item.isWin) : total > 0 && !String(item.profit || "").trim().startsWith("-");
                const netProfit = typeof item.netProfit === "number" && !isNaN(item.netProfit)
                  ? item.netProfit
                  : (isWin ? Number((total - amt).toFixed(2)) : -amt);
                const nextCmd = item.direction ? (String(item.direction).toUpperCase() === "DOWN" ? 1 : 0) : origDeal.command;
                const isDown = Number(nextCmd) === 1;
                const origOpen = Number(origDeal.openPrice) > 0 ? Number(origDeal.openPrice) : 1.0;
                const origClose = Number(origDeal.closePrice) > 0 ? Number(origDeal.closePrice) : origOpen;
                const step = Math.abs(origClose - origOpen) >= 0.00005 ? Math.abs(origClose - origOpen) : 0.0005;
                const nextClose = netProfit === 0
                  ? origOpen
                  : Number((origOpen + (isDown ? -step : step) * (netProfit > 0 ? 1 : -1)).toFixed(5));
                return Object.assign({}, origDeal, {
                  amount: amt,
                  profit: netProfit,
                  percentProfit: item.returnPct !== undefined && !isNaN(Number(item.returnPct)) ? Number(item.returnPct) : origDeal.percentProfit,
                  command: nextCmd,
                  openPrice: origOpen,
                  closePrice: nextClose,
                  asset: item.asset ? _toQuotexAssetCode(item.asset, origDeal.asset) : origDeal.asset
                });
              };
              if (closedById && Object.prototype.hasOwnProperty.call(closedById, id)) {
                if (!cCloned) { closedById = Object.assign({}, closedById); cCloned = true; }
                closedById[id] = apply(closedById[id]);
              }
              if (openedById && Object.prototype.hasOwnProperty.call(openedById, id)) {
                if (!oCloned) { openedById = Object.assign({}, openedById); oCloned = true; }
                openedById[id] = apply(openedById[id]);
              }
            }
          }
          const nextDeals = Object.assign({}, d, { closedIds: cIds, openedIds: oIds, closedById, openedById });
          lastWrapped = Object.assign({}, rs, { deals: nextDeals });
          return lastWrapped;
        };
      }
      const nextSig = JSON.stringify({
        h: Array.from(hiddenIds).sort(),
        c: customItems.map((it) => [it.id, it.amountNum, it.returnPct, it.totalReturn, it.asset, it.duration, it.direction, it.isWin]),
        o: Object.keys(overrideById).sort().map((k) => [k, overrideById[k].amountNum, overrideById[k].returnPct, overrideById[k].totalReturn, overrideById[k].asset, overrideById[k].duration, overrideById[k].direction, overrideById[k].isWin])
      });
      if (nextSig !== __qxDealsFilterSig) {
        __qxDealsFilterSig = nextSig;
        store.__hkDealsState.hiddenIds = hiddenIds;
        store.__hkDealsState.overrideById = overrideById;
        store.__hkDealsState.customItems = customItems;
        store.__hkDealsState.rev++;
        store.dispatch({ type: "__HK_DEALS_FILTER_SYNC__" });
      }
      return true;
    } catch {
      return false;
    }
  }
  function restoreTradeHistoryFromStorage() {
    const cache = loadTradeHistoryCache();
    const reduxActive = syncReduxDealsFilter(cache);
    const panel = findTradeHistoryPanel();
    if (!panel) return;
    ensureTradeHistoryStyles();
    const items = Array.isArray(cache.items) ? cache.items : [];
    const nativeOverrides = cache.nativeOverrides || {};
    const hiddenNative = new Set(cache.hiddenNative || []);
    const list = findTradeHistoryList(panel);
    let visibleNative = 0;
    if (list) {
      captureNativeHistTemplate(list);
      Array.from(list.children).forEach((child) => {
        if (child.nodeType !== 1 || child.classList.contains("hk-hist-row") || child.hasAttribute("data-hk-history-ui") || isNativeDateHeader(child)) return;
        const dealId = extractReactDealId(child);
        const managedByRedux = reduxActive && dealId && _isDealInRedux(dealId);
        const key = getNativeRowKey(child);
        if (isNativeRowHidden(child, hiddenNative)) {
          if (managedByRedux) return;
          delete child.dataset.hkActionsOpen;
          if (!child.classList.contains("hk-hist-hidden")) child.classList.add("hk-hist-hidden");
          return;
        }
        visibleNative++;
        if (child.classList.contains("hk-hist-hidden")) child.classList.remove("hk-hist-hidden");
        if (!managedByRedux && nativeOverrides[key] && child.dataset.hkNativeOverridden !== "1") applyNativeRowOverride(child, nativeOverrides[key]);
      });
    }
    const countEl = findTradeHistoryCountEl(panel);
    if (countEl && (items.length > 0 || hiddenNative.size > 0)) {
      const targetCount = String(visibleNative + items.length);
      if (countEl.textContent.trim() !== targetCount) countEl.textContent = targetCount;
    }
    const body = findTradeHistoryBody(panel);
    const customBox = getCustomHistoryContainer(panel);
    if (customBox) {
      if (reduxActive || items.length === 0) {
        const staleRows = customBox.querySelectorAll(".hk-hist-row");
        if (staleRows.length) staleRows.forEach((r) => r.remove());
      } else {
        const cacheIds = new Set(items.map((i) => i.id));
        customBox.querySelectorAll(".hk-hist-row").forEach((r) => { if (!cacheIds.has(r.dataset.hkHistId)) r.remove(); });
        const existingIds = new Set(Array.from(customBox.querySelectorAll(".hk-hist-row")).map((r) => r.dataset.hkHistId));
        items.forEach((item) => { if (!existingIds.has(item.id)) customBox.appendChild(buildTradeHistoryRowEl(item)); });
      }
    }
    if (body) {
      const emptyEl = body.querySelector(".Fx1rn, .aNpT8");
      if (emptyEl) {
        const shouldHide = items.length > 0 || visibleNative > 0;
        if (shouldHide && !emptyEl.classList.contains("hk-hist-empty-hidden")) emptyEl.classList.add("hk-hist-empty-hidden");
        else if (!shouldHide && emptyEl.classList.contains("hk-hist-empty-hidden")) emptyEl.classList.remove("hk-hist-empty-hidden");
      }
    }
  }
  let __qxHistObsBusy = false;
  function ensureTradeHistoryObserver(panel) {
    if (typeof MutationObserver !== "function") return;
    if (__qxHistPanelObs && __qxHistPanelObsTarget === document.body) return;
    try {
      if (__qxHistPanelObs) __qxHistPanelObs.disconnect();
      const target = document.body || panel;
      if (!target) return;
      __qxHistPanelObsTarget = target;
      __qxHistPanelObs = new MutationObserver((mutations) => {
        if (__qxHistObsBusy) return;
        const curPanel = findTradeHistoryPanel();
        if (!curPanel) return;
        let relevant = false;
        for (const m of mutations) {
          if (m.addedNodes.length === 0) continue;
          if (m.target && m.target.nodeType === 1 && (m.target.closest?.("[data-hk-history-ui], .hk-hist-row-actions, .hk-hist-custom-list, #trade-button-up, #trade-button-down"))) continue;
          for (const nd of m.addedNodes) {
            if (nd.nodeType !== 1) continue;
            if (nd.hasAttribute?.("data-hk-history-ui") || nd.classList?.contains?.("hk-hist-row-actions") || nd.classList?.contains?.("hk-hist-custom-list")) continue;
            if (nd === curPanel || nd.contains?.(curPanel) || nd.matches?.("[data-index]") || (curPanel.contains(nd) && nd.querySelector?.("[data-index]"))) {
              relevant = true;
              break;
            }
          }
          if (relevant) break;
        }
        if (!relevant) return;
        if (__qxHistObsTimer) return;
        __qxHistObsTimer = setTimeout(() => {
          __qxHistObsTimer = null;
          __qxHistObsBusy = true;
          try {
            restoreTradeHistoryFromStorage();
            syncTradeHistoryEditMode();
          } finally {
            setTimeout(() => { __qxHistObsBusy = false; }, 60);
          }
        }, 120);
      });
      __qxHistPanelObs.observe(target, { childList: true, subtree: true });
    } catch {}
  }
  function _hashDealSeed(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 123456789;
  }

  function drawDealMiniChartCanvas(canvas, data) {
    const w = Math.max(120, Math.round(canvas.clientWidth || canvas.parentElement?.clientWidth || 188));
    const h = Math.max(60, Math.round(canvas.clientHeight || canvas.parentElement?.clientHeight || 100));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Background (matches Quotex dark mini-chart card)
    ctx.fillStyle = "#232938";
    ctx.fillRect(0, 0, w, h);

    // Faint gridlines (3 vertical, 4 horizontal)
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i++) {
      const gx = Math.round((w * i) / 4) + 0.5;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    for (let j = 1; j <= 4; j++) {
      const gy = Math.round((h * j) / 5) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    // Seeded PRNG based on all editable fields so curve updates whenever ANY value changes
    const amt = Math.abs(parseHistMoneyNum(data.amountNum !== undefined ? data.amountNum : data.amount)) || 100;
    const pct = Number(data.returnPct) || 0;
    const total = data.totalReturn !== undefined ? Number(data.totalReturn) : (data.isWin ? amt * (1 + pct / 100) : 0);
    const isDown = String(data.direction || "UP").toUpperCase() === "DOWN";
    const isWin = data.isWin !== undefined ? Boolean(data.isWin) : total > 0;
    const isTie = total > 0 && Math.abs(total - amt) < 0.01;
    const seedStr = [data.id || "", data.asset || "", amt, pct, total, data.duration || data.time || "", isDown ? "D" : "U", isWin ? "W" : "L"].join("|");
    let seed = _hashDealSeed(seedStr);
    const rand = () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const n = 36;
    const entryIdx = 5;
    const padTop = 16;
    const padBot = 14;
    const plotH = h - padTop - padBot;
    const stepX = w / (n - 1);
    const vals = new Array(n).fill(0);
    const amp = 0.25 + Math.min(0.45, Math.abs(pct) / 220);

    // Pre-entry walk ending at 0
    for (let i = entryIdx - 1; i >= 0; i--) {
      vals[i] = vals[i + 1] + (rand() - 0.5) * 0.45;
    }
    // Outcome sign in price space: UP+WIN => +1 (higher = smaller y), DOWN+WIN => -1
    const outcomeSign = isTie ? 0 : (isDown ? -1 : 1) * (isWin ? 1 : -1);
    const endTarget = outcomeSign * (0.45 + rand() * 0.35 + amp * 0.3);
    for (let i = entryIdx + 1; i < n; i++) {
      const t = (i - entryIdx) / (n - 1 - entryIdx);
      const drift = endTarget * t;
      const noise = (rand() - 0.5) * (0.55 + amp * 0.25) * (1 - t * 0.55);
      vals[i] = vals[i - 1] * 0.55 + (drift + noise) * 0.45 + (endTarget / (n - entryIdx)) * 0.25;
    }
    // Guarantee final point strictly reflects win/loss/direction
    vals[n - 1] = outcomeSign === 0 ? 0 : endTarget;
    if (outcomeSign > 0 && vals[n - 1] <= 0.25) vals[n - 1] = 0.45;
    if (outcomeSign < 0 && vals[n - 1] >= -0.25) vals[n - 1] = -0.45;

    let minV = Math.min(0, ...vals);
    let maxV = Math.max(0, ...vals);
    if (maxV - minV < 0.2) { minV -= 0.5; maxV += 0.5; }
    const toY = (v) => padTop + plotH * (1 - (v - minV) / (maxV - minV));
    const entryY = Math.round(toY(0)) + 0.5;

    // Blue area fill under curve
    const grad = ctx.createLinearGradient(0, padTop, 0, h);
    grad.addColorStop(0, "rgba(45,129,201,0.28)");
    grad.addColorStop(1, "rgba(45,129,201,0.03)");
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let i = 0; i < n; i++) ctx.lineTo(i * stepX, toY(vals[i]));
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Blue price stroke
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const px = i * stepX;
      const py = toY(vals[i]);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "#2d81c9";
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.stroke();

    // Entry horizontal line + dot (red for DOWN, green for UP)
    const entryColor = isDown ? "#ff6251" : "#0faf59";
    const entryX = entryIdx * stepX;
    ctx.beginPath();
    ctx.moveTo(entryX, entryY);
    ctx.lineTo(w - 8, entryY);
    ctx.strokeStyle = entryColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(entryX, entryY, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = entryColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(entryX, entryY, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = "#d8dce2";
    ctx.fill();
  }

  function syncDealMiniCharts(panel) {
    if (!panel) return;
    const cache = loadTradeHistoryCache();
    const { overrideById } = _getQxDealsFilterMaps(cache);
    const customById = new Map();
    (Array.isArray(cache.items) ? cache.items : []).forEach((it) => { if (it && it.id) customById.set(it.id, it); });
    const wraps = panel.querySelectorAll('.VXY2i, [id^="trades-list-item__graph-"]');
    wraps.forEach((wrap) => {
      if (wrap.tagName === "CANVAS") return;
      const nativeCanvas = wrap.querySelector('canvas[id^="trades-list-item__graph-body-canvas-"]');
      const idFromCanvas = nativeCanvas ? nativeCanvas.id.replace("trades-list-item__graph-body-canvas-", "") : "";
      const idFromWrap = wrap.id && wrap.id.startsWith("trades-list-item__graph-") ? wrap.id.replace("trades-list-item__graph-", "") : "";
      const row = wrap.closest("[data-index], .j3EDe");
      const dealId = idFromCanvas || idFromWrap || (row ? extractReactDealId(row) : "");
      const data = (dealId && (customById.get(dealId) || overrideById[dealId])) || null;
      const existing = wrap.querySelector(":scope > canvas.hk-hist-mini-chart");
      if (!data) {
        if (existing) existing.remove();
        return;
      }
      const sig = JSON.stringify([dealId, data.asset, data.amountNum, data.returnPct, data.totalReturn, data.duration, data.direction, data.isWin]);
      try {
        if (getComputedStyle(wrap).position === "static") {
          wrap.style.position = "relative";
          wrap.dataset.hkHistoryPos = "1";
        }
      } catch {}
      let ov = existing;
      if (!ov) {
        ov = document.createElement("canvas");
        ov.className = "hk-hist-mini-chart";
        ov.setAttribute("data-hk-history-ui", "1");
        wrap.appendChild(ov);
      }
      if (ov.dataset.hkSig !== sig) {
        ov.dataset.hkSig = sig;
        drawDealMiniChartCanvas(ov, data);
      }
    });
  }

  function cleanupTradeHistoryActions() {
    const stale = document.querySelectorAll(".hk-history-toolbar, .hk-hist-row-actions, .hk-hist-add-btn, .hk-hist-mini-chart");
    if (stale.length) stale.forEach((el) => el.remove());
    const bound = document.querySelectorAll("[data-hk-history-bound]");
    if (bound.length) bound.forEach((el) => {
      delete el.dataset.hkHistoryBound;
      delete el.dataset.hkActionsOpen;
      if (el.dataset.hkHistoryPos === "1") {
        el.style.position = "";
        delete el.dataset.hkHistoryPos;
      }
    });
    document.querySelectorAll(".hk-hist-edit-on").forEach((el) => el.classList.remove("hk-hist-edit-on"));
    document.querySelectorAll(".hk-hist-panel-with-bar").forEach((el) => el.classList.remove("hk-hist-panel-with-bar"));
    document.querySelectorAll(".hk-hist-body-flex").forEach((el) => el.classList.remove("hk-hist-body-flex"));
  }
  window.__hkToggleTradeHistory = function (enabled) {
    CONFIG.tradeHistoryEdit = Boolean(enabled);
    try { localStorage.setItem("qx_trade_history_edit", CONFIG.tradeHistoryEdit ? "1" : "0"); } catch {}
    if (!CONFIG.tradeHistoryEdit) {
      cleanupTradeHistoryActions();
    } else {
      restoreTradeHistoryFromStorage();
      syncTradeHistoryEditMode();
    }
  };
  function syncTradeHistoryEditMode() {
    const panel = findTradeHistoryPanel();
    if (!panel) return;
    ensureTradeHistoryStyles();
    ensureTradeHistoryObserver(panel);
    bindMobileBriefcaseTrigger();
    // Remove any legacy banner/toolbar completely; visibility is controlled solely by Quick Settings toggle.
    const staleBars = panel.querySelectorAll(".hk-history-toolbar");
    if (staleBars.length) staleBars.forEach((el) => el.remove());
    if (panel.classList.contains("hk-hist-panel-with-bar")) panel.classList.remove("hk-hist-panel-with-bar");
    const body = findTradeHistoryBody(panel);
    if (body && body.classList.contains("hk-hist-body-flex")) body.classList.remove("hk-hist-body-flex");
    if (!CONFIG.tradeHistoryEdit) {
      cleanupTradeHistoryActions();
      return;
    }
    if (!panel.classList.contains("hk-hist-edit-on")) panel.classList.add("hk-hist-edit-on");
    const listEl = findTradeHistoryList(panel);
    syncTradeHistoryAddButton(panel, listEl);
    syncDealMiniCharts(panel);
    const customBoxEl = panel.querySelector(".hk-hist-custom-list");
    const allRows = [...(customBoxEl ? Array.from(customBoxEl.children) : []), ...(listEl ? Array.from(listEl.children) : [])];
    allRows.forEach((row) => {
      if (row.nodeType !== 1 || row.hasAttribute("data-hk-history-ui") || row.classList.contains("hk-hist-hidden") || isNativeDateHeader(row)) return;
      if (row.dataset.hkHistoryBound && row.querySelector(":scope > .hk-hist-row-actions")) return;
      row.dataset.hkHistoryBound = "1";
      try {
        if (getComputedStyle(row).position === "static") {
          row.style.position = "relative";
          row.dataset.hkHistoryPos = "1";
        }
      } catch {}
      const isCustom = row.classList.contains("hk-hist-row");
      const nativeKey = isCustom ? null : getNativeRowKey(row);
      row.querySelectorAll(":scope > .hk-hist-row-actions").forEach((el) => el.remove());
      const actions = document.createElement("div");
      actions.className = "hk-hist-row-actions";
      actions.setAttribute("data-hk-history-ui", "1");
      ["pointerdown", "mousedown", "touchstart", "click"].forEach((evt) => actions.addEventListener(evt, (ev) => ev.stopPropagation(), false));
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "hk-hist-btn-edit";
      editBtn.title = "Edit Trade";
      editBtn.setAttribute("aria-label", "Edit Trade");
      editBtn.innerHTML =
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>';
      editBtn.addEventListener("click", (e) => {
        e.preventDefault(); e.stopPropagation();
        const cache = loadTradeHistoryCache();
        if (isCustom) {
          const item = (cache.items || []).find((i) => i.id === row.dataset.hkHistId);
          if (!item) return;
          openTradeHistoryForm(item, (updated) => {
            cache.items = (cache.items || []).map((i) => (i.id === item.id ? updated : i));
            saveTradeHistoryCache(cache);
            syncTradeHistoryToAnalytics();
            row.replaceWith(buildTradeHistoryRowEl(updated));
            syncTradeHistoryEditMode();
          });
        } else {
          const curDealId = extractReactDealId(row);
          const customIdx = curDealId ? (cache.items || []).findIndex((i) => i.id === curDealId) : -1;
          if (customIdx !== -1) {
            const item = cache.items[customIdx];
            openTradeHistoryForm(item, (updated) => {
              cache.items[customIdx] = { ...updated, id: item.id };
              saveTradeHistoryCache(cache);
              syncReduxDealsFilter(cache);
              syncTradeHistoryToAnalytics(cache);
              syncTradeHistoryEditMode();
            });
            return;
          }
          const curKey = curDealId ? "nat_id_" + curDealId : getNativeRowKey(row);
          const existing = (cache.nativeOverrides && cache.nativeOverrides[curKey]) || extractNativeRowData(row);
          openTradeHistoryForm(existing, (updated) => {
            cache.nativeOverrides = cache.nativeOverrides || {};
            cache.nativeOverrides[curKey] = updated;
            saveTradeHistoryCache(cache);
            const handledByRedux = Boolean(curDealId && _isDealInRedux(curDealId) && syncReduxDealsFilter(cache));
            if (!handledByRedux) applyNativeRowOverride(row, updated);
            syncTradeHistoryToAnalytics(cache);
            syncTradeHistoryEditMode();
          });
        }
      });
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "hk-hist-btn-del";
      delBtn.title = "Delete Trade";
      delBtn.setAttribute("aria-label", "Delete Trade");
      delBtn.innerHTML =
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>';
      delBtn.addEventListener("click", (e) => {
        e.preventDefault(); e.stopPropagation();
        const cache = loadTradeHistoryCache();
        if (isCustom) {
          cache.items = (cache.items || []).filter((i) => i.id !== row.dataset.hkHistId);
          row.remove();
        } else {
          const curDealId = extractReactDealId(row);
          const customIdx = curDealId ? (cache.items || []).findIndex((i) => i.id === curDealId) : -1;
          if (customIdx !== -1) {
            cache.items = (cache.items || []).filter((i) => i.id !== curDealId);
          } else {
            const curKey = curDealId ? "nat_id_" + curDealId : getNativeRowKey(row);
            const allRowKeys = getNativeRowKeys(row);
            if (curKey && !allRowKeys.includes(curKey)) allRowKeys.push(curKey);
            cache.hiddenNative = Array.from(new Set([...(cache.hiddenNative || []), ...allRowKeys]));
            if (cache.nativeOverrides) {
              allRowKeys.forEach((k) => delete cache.nativeOverrides[k]);
            }
          }
          const handledByRedux = Boolean(curDealId && _isDealInRedux(curDealId) && syncReduxDealsFilter(cache));
          if (!handledByRedux && customIdx === -1) row.classList.add("hk-hist-hidden");
        }
        const visibleNative = listEl ? Array.from(listEl.children).filter((c) => c.nodeType === 1 && !c.hasAttribute("data-hk-history-ui") && !c.classList.contains("hk-hist-hidden") && !isNativeDateHeader(c)).length : 0;
        cache.clearAllNative = false;
        cache.count = String(visibleNative + (cache.items || []).length);
        saveTradeHistoryCache(cache);
        syncReduxDealsFilter(cache);
        syncTradeHistoryToAnalytics(cache);
        restoreTradeHistoryFromStorage();
      });
      actions.appendChild(editBtn);
      actions.appendChild(delBtn);
      row.appendChild(actions);
    });
  }
  // __HK_TRADE_HISTORY_END__

  // Shared live Demo truth check + silent SPA recovery (handles reload on /en/trade post-load!)
  function isReallyOnDemo() {
    // 1) Primary live source: Quotex account/location guard singleton (accurate even after SPA switches)
    try {
      const guard = _getQxGuardSingleton();
      if (guard) {
        const snap = guard.getSnapshot();
        if (snap && (snap.kind === "demo" || snap.activeAccount === "demo")) return true;
        if (snap && (snap.kind === "live" || snap.activeAccount === "live")) return false;
      }
    } catch (_) {}
    // 2) Secondary live source: Redux global.isDemo
    try {
      const store = _getQxReduxStore();
      if (store) {
        const g = store.getState()?.global;
        if (g && typeof g.isDemo === "boolean") return g.isDemo;
      }
    } catch (_) {}
    // 3) Shadow DOM fallback (document-start Tampermonkey / extension)
    for (const r of getTriggerRoots()) {
      const nameEl = r.querySelector(".name");
      if (nameEl) {
        if (nameEl.classList.contains("demo") || /demo/i.test(nameEl.textContent || "")) return true;
        if (nameEl.classList.contains("live") || /live/i.test(nameEl.textContent || "")) return false;
      }
    }
    for (const entry of __getShadowEntries("qx-usermenu-account-option")) {
      const link = entry.host.closest("a");
      const isDemoOpt = /demo/i.test(link?.getAttribute("href") || "");
      const checked = Boolean(entry.root.querySelector(".root.checked"));
      if (isDemoOpt && checked) return true;
      if (!isDemoOpt && checked) return false;
    }
    return null;
  }

  var __qxLastSwitchTs = 0;
  var __qxAutoDemoDone = false;
  var __qxAutoDemoAttempts = 0;
  const CHANGED_MODAL_SEL = '.modal-account-type-changed, [class*="account-type-changed"], [class*="AccountTypeChanged"]';

  function applySilentSwitchCloak() {
    let cloak = document.getElementById("__qx_silent_switch__");
    if (cloak) return cloak;
    cloak = document.createElement("style");
    cloak.id = "__qx_silent_switch__";
    cloak.textContent =
      '[class*="Usermenu-Dropdown"],[class*="usermenu__dropdown"],[class*="usermenu__select"],.O7WRT,.k8H4a,.d3TMs,.kKJhh,.erxts,.ohDpJ,.keZDF,.RDtBn,div:has(> ul qx-usermenu-account-option),li:has(qx-usermenu-account-option),.modal:has(.modal-account-type-changed),.modal-account-type-changed,[class*="account-type-changed"],[class*="AccountTypeChanged"],[role="dialog"],.Qoe8i,.rCJFo,.qM5DC,img[src*="82fd02d357e83bdee1a6"],[class*="loader" i],[class*="preloader" i],[class*="spinner" i]{opacity:0!important;visibility:hidden!important;pointer-events:none!important;}';
    (document.head || document.documentElement).appendChild(cloak);
    hideFixedDropdownOverlays();
    return cloak;
  }

  function findAccountModal() {
    const known = document.querySelector(CHANGED_MODAL_SEL);
    if (known) return known;
    for (const el of document.querySelectorAll('[role="dialog"], .modal')) {
      const t = (el.textContent || "").trim();
      if (/choose account|account type|switched to|demo account/i.test(t)) return el;
    }
    return null;
  }

  function finishDemoSwitchRecovery(cloak) {
    __qxSwitchingToDemo = false;
    try { cloak && cloak.remove(); } catch (_) {}
    if (isReallyOnDemo() === true) {
      __qxAutoDemoDone = true;
      __qxFixUrlReverts = 0;
      __qxFixUrlLast = 0;
      __qxLastPushBalNum = null;
      // Re-target Helmet / 0xd2eb watchdog back to PINNED_TITLE after SPA transition to /en/demo-trade
      window.__bmHelmetSynced = false;
      try { localStorage.setItem("__hk_demo_path__", "/en/demo-trade"); } catch (_) {}
      fixURL();
      installTitlePin();
      installLiveStateSubscribers();
      flushLiveBalanceCache();
      syncRecordedTradesFromRedux(true);
      scheduleAccountRestore();
      runAll();
      if (typeof window.__hkForceChartRedraw === "function") {
        setTimeout(window.__hkForceChartRedraw, 120);
      }
    }
  }

  function watchAndFinishDemoSwitch(cloak) {
    let tries = 0;
    let clickedClose = false;
    const modalTimer = setInterval(() => {
      tries++;
      const modal = findAccountModal();
      if (modal) {
        const btn = modal.querySelector(".modal__close, button[aria-label='Close'], button");
        if (btn) {
          btn.click();
          clickedClose = true;
        }
      }
      const trigger = document.querySelector("qx-usermenu-trigger, .usermenu__info");
      if (tries >= 3 && getAccountLink(true) && trigger) {
        // Close dropdown if still open after SPA switch
        if (isReallyOnDemo() === true) trigger.click();
      }
      const onDemo = isReallyOnDemo() === true;
      const ddGone = !document.querySelector(".O7WRT, .erxts, qx-usermenu-account-option");
      const modalGone = !modal || getComputedStyle(modal).display === "none";
      if ((onDemo && ddGone && ((clickedClose && modalGone) || (!clickedClose && modalGone && tries >= 8))) || tries >= 55) {
        clearInterval(modalTimer);
        finishDemoSwitchRecovery(cloak);
      }
    }, 60);
  }

  function switchToDemoSilently(force) {
    if (!force && Date.now() - __qxLastSwitchTs < 2500) return;
    if (__qxSwitchingToDemo) return;
    __qxLastSwitchTs = Date.now();
    __qxSwitchingToDemo = true;
    const trigger = document.querySelector("qx-usermenu-trigger, .usermenu__info");
    const saveDemoHref = (el) => {
      try {
        if (!el || !el.href) return;
        const p = new URL(el.href, window.location.origin).pathname;
        if (/^(\/[a-z]{2})?\/demo(-trade)?(\/|$)/i.test(p)) localStorage.setItem("__hk_demo_path__", p);
      } catch (_) {}
    };
    const direct = getAccountLink(true);
    if (direct) {
      saveDemoHref(direct);
      const cloak = applySilentSwitchCloak();
      direct.click();
      setTimeout(() => watchAndFinishDemoSwitch(cloak), 140);
      return;
    }
    if (!trigger) {
      __qxSwitchingToDemo = false;
      return;
    }
    const cloak = applySilentSwitchCloak();
    trigger.click();
    let tries = 0;
    const step = () => {
      tries++;
      const dl = getAccountLink(true);
      if (dl) {
        saveDemoHref(dl);
        if (isReallyOnDemo() !== true) dl.click();
        setTimeout(() => watchAndFinishDemoSwitch(cloak), 140);
        return;
      }
      if (tries < 12) setTimeout(step, 80);
      else watchAndFinishDemoSwitch(cloak);
    };
    setTimeout(step, 80);
  }

  function ensureDemoSessionActive(force) {
    try {
      if (/\/(balance|payments|deposit|withdraw|cashier|profile|transactions|analytics|settings|trades|market|tournaments|support)/i.test(window.location.href)) return;
      const realDemo = isReallyOnDemo();
      if (realDemo === true) {
        __qxAutoDemoDone = true;
        try {
          if (!localStorage.getItem("__hk_demo_path__")) localStorage.setItem("__hk_demo_path__", "/en/demo-trade");
        } catch (_) {}
        return;
      }
      if (realDemo !== false) return;
      if (__qxSwitchingToDemo) return;
      if (!force && (__qxAutoDemoAttempts >= 2 || Date.now() - __qxLastSwitchTs < 2500)) return;
      __qxAutoDemoAttempts++;
      switchToDemoSilently(Boolean(force));
    } catch (_) {}
  }

  function runAll() {
    applyLiveTickStyle();
    if (CONFIG.removeBanner) applyBannerRemoval();
    ensureDemoSessionActive(false);
    syncBalanceAndLevel();
    fixLevelBadge();
    setRealActive();
    fixAccountBadge();
    syncRecordedTradesFromRedux(false);
    fixBrokerAnalytics();
    scheduleLeaderboardRefresh();
    try { fixLeaderboardTooltip(); } catch (_) {}
    fixPaymentsPage();
    restoreTradeHistoryFromStorage();
    syncTradeHistoryEditMode();
    if (CONFIG.greenLinePct > 0) _updateGreenLine(CONFIG.greenLinePct);
    if (typeof window.__hkCleanWatermark === "function") window.__hkCleanWatermark();
    // Canonical URL route-table splice retry + live state subscribers + title pin
    if (!__qxSwitchingToDemo && !window.__bmRouteTableSpliced && /\/demo(-trade)?(\/|$|\?)/i.test(window.location.pathname)) {
      fixURL();
    }
    installLiveStateSubscribers();
    if (!__qxSwitchingToDemo) installTitlePin();
  }

  window.__qxRecoverAndSync = function () {
    __qxAutoDemoDone = false;
    __qxAutoDemoAttempts = 0;
    __qxLastPushBalNum = null;
    ensureDemoSessionActive(true);
    if (!__qxSwitchingToDemo) {
      fixURL();
      installTitlePin();
    }
    installLiveStateSubscribers();
    syncRecordedTradesFromRedux(true);
    runAll();
  };

  // --- MAIN ---
  applyLiveTickStyle();
  interceptHistory();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      window.__qxBootDone = true;
      fixURL();
    }, { once: true });
  } else {
    window.__qxBootDone = true;
    fixURL();
  }

  // License check pehle karo (async)
  checkLicense().then((valid) => {
    if (!valid) return;
    ensureDemoSessionActive(false);
    if (!__qxSwitchingToDemo) fixURL();
    runAll();
    if (typeof window.__hkForceChartRedraw === "function") {
      setTimeout(window.__hkForceChartRedraw, 120);
    }
    installDepositFullscreen();
    installLeaderboardTooltipHook();
    // 1500ms interval
    let lastURL = window.location.href;
    setInterval(() => {
      if (window.location.href !== lastURL) {
        lastURL = window.location.href;
        if (!__qxSwitchingToDemo) fixURL();
      }
      runAll();
    }, 1500);
    // Watch the demo account balance row for native Quotex pencil-edit changes (.KB854 Confirm/Enter + qx-protected-text + legacy .YnoT0).
    (function installDemoBalanceWatcher() {
      if (window.__qxDemoBalWatcher) return;
      window.__qxDemoBalWatcher = true;
      var _lastSeenDemoNum = -1;
      function applyPencilBal(rawValue) {
        var num = parseFloat(String(rawValue == null ? "" : rawValue).replace(/[$,\s]/g, ""));
        if (isNaN(num) || num < 0) return;
        var prevRaw = readRawDomBalance();
        __pencilStartBalNum = prevRaw ? prevRaw.num : null;
        __pencilTargetNum = num;
        var formatted = "$" + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        __realTriggerBal = formatted;
        __lastPencilTs = Date.now();
        _lastSeenDemoNum = num;
        CONFIG.customDisplayBalance = null;
        try { localStorage.removeItem("qx_custom_display_balance"); } catch (_) {}
        _cacheBalance({ text: formatted, num: num }, true);
        scheduleAccountRestore();
        runAll();
      }
      document.addEventListener("click", function (e) {
        var btn = e.target && e.target.closest ? e.target.closest("button") : null;
        if (!btn) return;
        var txt = (btn.textContent || "").trim();
        if (/^(buy|sell|up|down|higher|lower)$/i.test(txt)) {
          setTimeout(() => { flushLiveBalanceCache(); fixUsermenuTrigger(); }, 250);
          setTimeout(() => { flushLiveBalanceCache(); fixUsermenuTrigger(); }, 700);
          setTimeout(() => { flushLiveBalanceCache(); fixUsermenuTrigger(); }, 1400);
        }
        var box = getPencilEditBox(btn);
        var input = box && box.querySelector('input.input-control__input, input[type="number"], input[type="text"]');
        if (input) applyPencilBal(input.value);
      }, true);
      document.addEventListener("keydown", function (e) {
        if (e.key !== "Enter") return;
        var input = e.target && e.target.closest ? e.target.closest("input") : null;
        if (input && getPencilEditBox(input)) applyPencilBal(input.value);
      }, true);
      window.addEventListener("pagehide", flushLiveBalanceCache);
      window.addEventListener("beforeunload", flushLiveBalanceCache);
      setInterval(function () {
        var raw = readRawDomBalance() || _readReduxBalance();
        if (!raw || isPencilSettling(raw.num)) return;
        if (_lastSeenDemoNum === -1) {
          _lastSeenDemoNum = raw.num;
          __realTriggerBal = raw.text;
          _cacheBalance({ text: raw.text, num: raw.num }, raw.isDemo);
          return;
        }
        if (Math.abs(raw.num - _lastSeenDemoNum) > 0.001) {
          _lastSeenDemoNum = raw.num;
          __realTriggerBal = raw.text;
          _cacheBalance({ text: raw.text, num: raw.num }, raw.isDemo);
          scheduleAccountRestore();
          runAll();
        }
      }, 300);
    })();
    // Keep the real Quotex WebSocket on Demo so clicking Buy/Sell never pops up "Choose account to continue"
    (function installLiveAccountSwitchGuard() {
      if (window.__qxLiveGuardInstalled) return;
      window.__qxLiveGuardInstalled = true;
      document.addEventListener("click", function (ev) {
        if (!ev.isTrusted) return;
        const link = ev.target && ev.target.closest ? ev.target.closest('a[href*="/trade"]:not([href*="demo"])') : null;
        if (link && /\/trade(\/|$|\?|#)/i.test(link.getAttribute("href") || "") && (link.closest(".erxts, .ohDpJ, .O7WRT, .keZDF, .RDtBn, .k8H4a, .d3TMs") || link.querySelector("qx-usermenu-account-option")) && isReallyOnDemo() === true) {
          ev.preventDefault();
          ev.stopPropagation();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          const trigger = document.querySelector("qx-usermenu-trigger, .usermenu__info");
          if (trigger) trigger.click();
        }
      }, true);
      document.addEventListener("click", function (ev) {
        if (!ev.isTrusted) return;
        const btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
        if (!btn) return;
        const txt = (btn.textContent || "").trim();
        if (/^(buy|sell|up|down|higher|lower)$/i.test(txt) && isReallyOnDemo() === false) {
          ev.preventDefault();
          ev.stopPropagation();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          switchToDemoSilently(true);
        }
      }, true);
    })();
    // Capture account presses before the broker's own handler can repaint Demo.
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (e.target?.closest?.('qx-usermenu-trigger, [class*="Usermenu"], [class*="usermenu"]'))
          holdLiveThroughInteraction();
      },
      true,
    );
    document.addEventListener(
      "click",
      (e) => {
        if (e.target?.closest?.('qx-usermenu-trigger, [class*="Usermenu"], [class*="usermenu"]'))
          holdLiveThroughInteraction();
      },
      true,
    );
    window.addEventListener("__hk_shadow_attached__", (e) => {
      // Observe the fresh shadow root right away so the broker's first
      // "Demo" render is corrected before the browser paints it.
      try {
        if (e.detail?.host?.matches?.("qx-usermenu-trigger")) observeTriggerRoot(e.detail.root);
      } catch (err) {}
      scheduleAccountRestore();
    });
    if (!window.__qxPushHook) {
      window.__qxPushHook = true;
      const _push = history.pushState;
      history.pushState = function () {
        const r = _push.apply(this, arguments);
        try {
          scheduleAccountRestore();
        } catch (err) {}
        return r;
      };
    }
    window.addEventListener("popstate", scheduleAccountRestore);
    window.addEventListener("pageshow", scheduleAccountRestore);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) scheduleAccountRestore();
    });
    // Periodic remote re-check every 2 minutes
    setInterval(async () => {
      const key = localStorage.getItem("qx_license");
      if (!key) {
        location.reload();
        return;
      }
      const remote = await validateKeyRemote(key);
      if (!remote.valid && !remote.offline && (remote.reason === "device" || remote.reason === "expired" || remote.reason === "revoked")) {
        localStorage.removeItem("qx_license");
        const reason = remote.reason === "device"
          ? "Device limit reached for this key."
          : remote.reason === "expired"
            ? "License has expired."
            : "License has been revoked.";
        if (redirectToWhatsappAfterDelay(reason, remote.whatsappChannelLink)) return;
        if (remote.reason === "device") {
          showBlockedPopup("device");
        } else if (remote.reason === "expired") {
          showBlockedPopup("expired");
        } else {
          showBlockedPopup("revoked");
        }
      }
    }, 120000);
    // Only react immediately when navigation replaces the account trigger.
    // Regular trading DOM updates are ignored, keeping orders responsive.
    let _busy = false;
    const _mainObs = new MutationObserver((mutations) => {
      if (!__qxLeaderboardApplying && !_tooltipApplying) {
        const leaderboardChanged = mutations.some((m) =>
          m.addedNodes.length > 0 &&
          Array.from(m.addedNodes).some(
            (node) =>
              node.nodeType === 1 &&
              (node.matches?.(".dTe77, .JGDMG, .nLadc, .o9uRM, .ooXr5, .Y2zC4, .LHysD, .cRgFr, .yOvLk, .JI_Kk, .hS9FZ, .M4l1G, .egHS4, .Bsca8, .CYmPX, .M_p_O") ||
                (node.childElementCount > 0 && node.querySelector?.(".dTe77, .JGDMG, .nLadc, .o9uRM, .ooXr5, .Y2zC4, .LHysD, .cRgFr, .yOvLk, .JI_Kk, .hS9FZ, .M4l1G, .egHS4, .Bsca8, .CYmPX, .M_p_O"))),
          ),
        );
        if (leaderboardChanged) {
          scheduleLeaderboardRefresh(60);
        }
      }
      if (_busy || __accountFixing) return;
      const accountChanged = mutations.some((m) =>
        Array.from(m.addedNodes).some(
          (node) =>
            node.nodeType === 1 &&
            (node.matches?.("qx-usermenu-trigger") || node.querySelector?.("qx-usermenu-trigger")),
        ),
      );
      if (!accountChanged) return;
      _busy = true;
      scheduleAccountRestore();
      setTimeout(() => {
        runAll();
        _busy = false;
      }, 180);
    });
    const _attachMainObs = () => {
      const target = document.body || document.documentElement;
      if (target) _mainObs.observe(target, { childList: true, subtree: true });
    };
    if (document.body || document.documentElement) _attachMainObs();
    else document.addEventListener("DOMContentLoaded", _attachMainObs, { once: true });

    // Leaderboard open detect - app__sidepanel pe observer
    const _sidepanel = document.querySelector(".app__sidepanel");
    if (_sidepanel) {
      new MutationObserver((mutations) => {
        if (__qxLeaderboardApplying || _tooltipApplying) return;
        const added = mutations.some((m) => m.addedNodes.length > 0 && Array.from(m.addedNodes).some((node) => node.nodeType === 1 && node.childElementCount > 0));
        if (added) scheduleLeaderboardRefresh(80);
      }).observe(_sidepanel, { childList: true });
    }

    // Leaderboard open/close observer - M_p_O container
    const _lbObserver = new MutationObserver((mutations) => {
      // Ignore our own text/avatar writes. Refresh only when the broker mounts
      // or replaces leaderboard rows/our active avatar. The latter is needed
      // because React can recycle a stranger's photo into the configured row.
      // Also skip entirely while tooltip is writing to avoid feedback cascade.
      if (__qxLeaderboardApplying || _tooltipApplying) return;
      const rowsChanged = mutations.some((mutation) =>
        Array.from(mutation.addedNodes).some(
          (node) =>
            node.nodeType === 1 &&
            !node.matches?.('[data-qx-default-avatar="1"],img[data-qx-logo="1"]') &&
            (node.matches?.(".nLadc, .OgbCM, .LHysD, .w7rvM, .hS9FZ, .JI_Kk, .CYmPX, .Bsca8") ||
              node.querySelector?.(".nLadc, .OgbCM, .LHysD, .w7rvM, .hS9FZ, .JI_Kk, .CYmPX, .Bsca8") ||
              mutation.target?.closest?.('[data-qx-mine="1"]')),
        ),
      );
      if (rowsChanged) {
        scheduleLeaderboardRefresh(60);
      }
    });
    // The broker recreates .M_p_O every time the leaderboard is reopened,
    // so re-bind to the current node instead of watching a detached one.
    let _lbBound = null;
    setInterval(() => {
      const lbParent = findLeaderboardRoot() || document.querySelector(".M4l1G, .M_p_O");
      if (lbParent === _lbBound) return;
      _lbObserver.disconnect();
      _lbBound = lbParent;
      if (lbParent) {
        _lbObserver.observe(lbParent, { childList: true, subtree: true });
        fixLeaderboardBeforePaint();
        scheduleLeaderboardRefresh(30);
        setTimeout(() => scheduleLeaderboardRefresh(0), 350);
      }
    }, 400);
  });
})();
(function () {
  "use strict";
  function _initPaymentsEditor() {
  if (window.__qxPaymentsEditorInit) return;
  window.__qxPaymentsEditorInit = true;
  // _HK_WA / _HK_TG are defined in the outer IIFE scope — not accessible here.
  // Read the same values from the window globals set by the script delivery route.
  var _fwa = (window.__HK_WA_CHANNEL__ && window.__HK_WA_CHANNEL__.length > 4) ? window.__HK_WA_CHANNEL__ : "";
  var _ftg = (window.__HK_TG_CHANNEL__ && window.__HK_TG_CHANNEL__.length > 2) ? window.__HK_TG_CHANNEL__ : "";
  var _fbrand = (window.__HK_BRAND__ && window.__HK_BRAND__.length > 0) ? window.__HK_BRAND__ : "HK CODER";
  var _fshort = (window.__HK_SHORT__ && window.__HK_SHORT__.length > 0) ? window.__HK_SHORT__ : "HK";
  if (!document.getElementById("fake-txn-style")) {
    const s = document.createElement("style");
    s.id = "fake-txn-style";
    s.innerHTML = `#fake-txn-modal{display:none;position:fixed;inset:0;width:100%;height:100%;background:rgba(10,14,18,.75);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);z-index:999999;justify-content:center;align-items:center;padding:env(safe-area-inset-top,0px) 12px env(safe-area-inset-bottom,0px);box-sizing:border-box;font-family:"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}#fake-txn-content{position:relative;background:linear-gradient(180deg,#181e24 0%,#101418 50%,#090c0f 100%);padding:18px 20px 22px;border-radius:22px;width:min(420px,calc(100vw - 24px));color:#e6edf3;box-shadow:0 25px 70px rgba(0,0,0,.85),0 0 20px rgba(46,204,113,.15);border:2px solid #2d3640;max-height:min(88dvh,88vh,720px);overflow-y:auto;box-sizing:border-box;}#fake-txn-content .ft-header{position:sticky;top:-18px;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:12px;margin:-18px -20px 0;padding:16px 18px 10px 20px;background:linear-gradient(180deg,#181e24 0%,#141a20 85%,rgba(20,26,32,0.92) 100%);border-radius:20px 20px 0 0;}#fake-txn-content h3{margin:0;color:#fff;font-family:"Space Grotesk",sans-serif;font-size:19px;font-weight:900;letter-spacing:-.5px;display:flex;align-items:center;gap:10px;min-width:0;flex:1;}#fake-txn-content h3 span{display:flex;align-items:center;gap:10px;min-width:0;}#fake-txn-content h3 span:before{content:"${_fshort}";display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;flex:0 0 34px;background:linear-gradient(135deg,#65e7ae 0%,#2ecc71 45%,#188d4e 100%);border:2px solid #15181d;border-radius:10px;font-size:12px;font-weight:900;color:#071910;box-shadow:0 0 12px rgba(46,204,113,.4);}#ft-close-x,#ft-action-close-x{width:40px;height:40px;min-width:40px;min-height:40px;flex:0 0 40px;border-radius:50%;border:1.5px solid #3d4956;background:linear-gradient(180deg,#2b333c 0%,#161b20 100%);color:#e6edf3;font-size:16px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;line-height:1;padding:0;touch-action:manipulation;-webkit-appearance:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 2px 8px rgba(0,0,0,.35);position:relative;z-index:12;}#ft-close-x:hover,#ft-action-close-x:hover{border-color:#2ecc71;color:#fff;background:linear-gradient(180deg,#33414e 0%,#1d2630 100%);}.ft-subtitle{font-size:11px;color:#788898;margin:6px 0 16px;border-bottom:1.5px solid #28333e;padding:0 0 12px;font-weight:700;display:flex;align-items:center;gap:6px;}.ft-subtitle:before{content:"";width:6px;height:6px;border-radius:50%;background:#2ecc71;box-shadow:0 0 8px #2ecc71;display:inline-block;}.ft-group{margin-bottom:13px;}.ft-group label{display:block;font-size:10px;color:#788898;margin-bottom:6px;font-weight:900;text-transform:uppercase;letter-spacing:.65px;}.ft-group input,.ft-group select{width:100%;padding:10px 12px;background:#090d10;border:1.5px solid #252f3a;border-radius:12px;color:#fff;box-sizing:border-box;font-size:13px;font-family:"DM Sans",sans-serif;font-weight:700;outline:none;transition:border-color .15s ease,box-shadow .15s ease;box-shadow:inset 0 2px 4px rgba(0,0,0,.6);}.ft-group input:focus,.ft-group select:focus{border-color:#2ecc71;box-shadow:0 0 10px rgba(46,204,113,.25),inset 0 2px 4px rgba(0,0,0,.6);}.ft-group select option{background:#101418;color:#fff;}#ft-date{color-scheme:dark;cursor:pointer;}.ft-time-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;}.ft-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px;}.ft-btns button{min-height:44px;padding:10px;border-radius:12px;font-family:"Space Grotesk",sans-serif;font-weight:900;cursor:pointer;font-size:12px;text-transform:uppercase;letter-spacing:.5px;transition:all .15s ease;-webkit-appearance:none;touch-action:manipulation;}#ft-submit{background:linear-gradient(180deg,#65e7ae 0%,#2ecc71 45%,#188d4e 100%);color:#071910;border:2px solid #15181d;box-shadow:0 4px 15px rgba(46,204,113,.4);grid-column:span 2;}#ft-submit:hover{box-shadow:0 6px 20px rgba(46,204,113,.6);}#ft-clear{background:linear-gradient(180deg,#2b333c 0%,#182028 100%);color:#cbd5e1;border:1.5px solid #33404d;}#ft-clear-orig{background:linear-gradient(180deg,#2b333c 0%,#182028 100%);color:#cbd5e1;border:1.5px solid #33404d;}#ft-cancel{background:linear-gradient(180deg,#222a33 0%,#151b22 100%);color:#94a3b8;border:1.5px solid #28333e;grid-column:span 2;}#ft-action-modal{display:none;position:fixed;inset:0;width:100%;height:100%;background:rgba(10,14,18,.75);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);z-index:1000000;justify-content:center;align-items:center;padding:env(safe-area-inset-top,0px) 12px env(safe-area-inset-bottom,0px);box-sizing:border-box;font-family:"DM Sans",sans-serif;}#ft-action-content{background:linear-gradient(180deg,#181e24 0%,#101418 50%,#090c0f 100%);padding:20px;border-radius:20px;width:min(320px,calc(100vw - 24px));color:#e6edf3;border:2px solid #2d3640;box-shadow:0 25px 70px rgba(0,0,0,.85),0 0 20px rgba(46,204,113,.15);text-align:center;box-sizing:border-box;}#ft-action-content h4{margin:0 0 15px;color:#fff;font-family:"Space Grotesk",sans-serif;font-size:18px;font-weight:900;display:flex;align-items:center;justify-content:space-between;gap:10px;}.ft-action-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;}.ft-action-btns button{min-height:42px;padding:11px;border-radius:11px;font-weight:900;cursor:pointer;font-family:"Space Grotesk",sans-serif;font-size:12px;text-transform:uppercase;-webkit-appearance:none;touch-action:manipulation;}#ft-edit-btn{background:linear-gradient(180deg,#65e7ae 0%,#2ecc71 45%,#188d4e 100%);color:#071910;border:2px solid #15181d;box-shadow:0 4px 15px rgba(46,204,113,.4);}#ft-del-btn{background:linear-gradient(180deg,#ef4444 0%,#dc2626 50%,#991b1b 100%);color:#fff;border:1.5px solid #7f1d1d;box-shadow:0 4px 15px rgba(239,68,68,.3);}#ft-action-close{background:linear-gradient(180deg,#222a33 0%,#151b22 100%);margin-top:10px;width:100%;min-height:42px;padding:10px;border:1.5px solid #28333e;border-radius:11px;color:#94a3b8;font-weight:800;cursor:pointer;touch-action:manipulation;}.ft-admin-contacts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px;padding-top:16px;border-top:1.5px solid #28333e;}.ft-admin-box{background:#0c1014;border:1.5px solid #252f3a;border-radius:14px;padding:10px;text-align:center;box-shadow:inset 0 1px 3px rgba(0,0,0,.5);}.ft-admin-btn{display:block;padding:8px 6px;border-radius:9px;font-size:11px;font-weight:900;text-decoration:none;color:#fff;margin-bottom:5px;font-family:"Space Grotesk",sans-serif;text-transform:uppercase;letter-spacing:.5px;}.ft-tg-btn{background:linear-gradient(180deg,#38bdf8 0%,#0284c7 100%);border:1px solid #0284c7;box-shadow:0 2px 8px rgba(56,189,248,.3);}.ft-wa-btn{background:linear-gradient(180deg,#4ade80 0%,#16a34a 100%);border:1px solid #16a34a;box-shadow:0 2px 8px rgba(74,222,128,.3);}.ft-admin-val{font-size:10px;color:#788898;word-break:break-all;font-weight:700;}[data-qx-amount-trigger="1"]{cursor:pointer!important;touch-action:manipulation;position:relative;-webkit-tap-highlight-color:rgba(46,204,113,.2);user-select:none;}[data-qx-amount-trigger="1"]::after{content:"";position:absolute;inset:-14px -12px;pointer-events:auto;}.transactions-list .custom-fake-txn{display:grid;grid-template-areas:"id date status type method amount";grid-template-columns:calc(18% - 50px) 13% 20% 15% 24% 10%;column-gap:10px;align-items:center;border-top:1px solid var(--color-black-05,rgba(255,255,255,0.06));margin:10px 0;padding:20px 10px 0;}.custom-fake-txn .ft-status-row{display:inline-flex;align-items:center;gap:10px;flex-wrap:nowrap;}.custom-fake-txn .custom-cancel-btn{color:#2f96f3!important;font-size:13px;font-weight:500;text-decoration:none;white-space:nowrap;cursor:pointer;}.custom-fake-txn .hk-st-circle{align-items:center;border-radius:100px;display:inline-flex;height:18px;width:18px;min-width:18px;justify-content:center;margin-inline-end:8px;color:#fff;font-size:11px;font-weight:900;}.custom-fake-txn .hk-st-circle svg{width:10px;height:10px;fill:currentColor;}.custom-fake-txn .hk-st-ok{background-color:#0faf59;color:#fff;}.custom-fake-txn .hk-st-fail{background-color:#ff6251;color:#fff;}.custom-fake-txn .hk-st-wait{background-color:rgba(255,255,255,0.12);color:#cbd5e1;}.ft-status-row{display:flex;align-items:center;justify-content:flex-start;gap:2px;}.custom-fake-txn{cursor:pointer;touch-action:manipulation;}#fake-txn-content::-webkit-scrollbar{width:6px;}#fake-txn-content::-webkit-scrollbar-thumb{background:#28333e;border-radius:20px;}@media(max-width:1023.98px){.transactions-list .custom-fake-txn{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:5px;grid-template-areas:"id status amount" "date type method";}}@media(max-width:600px){#fake-txn-modal{align-items:flex-end;padding:env(safe-area-inset-top,12px) 0 0;}#fake-txn-content{width:100%;max-width:none;max-height:min(86dvh,86vh);padding:16px 18px max(20px,env(safe-area-inset-bottom));border-radius:22px 22px 0 0;border-bottom:0;}#fake-txn-content .ft-header{top:-16px;margin:-16px -18px 0;padding:14px 16px 10px 18px;}#ft-action-modal{align-items:flex-end;padding:0;}#ft-action-content{width:100%;max-width:none;border-radius:20px 20px 0 0;border-bottom:0;padding-bottom:max(20px,env(safe-area-inset-bottom));}}@media(max-width:567.98px){.transactions-list .custom-fake-txn{grid-template-columns:70% 30%;row-gap:5px;grid-template-areas:"id amount" "date method" "status type";}.transactions-list .custom-fake-txn .hk-st-circle,.transactions-list .custom-fake-txn .wjdDr,.transactions-list .custom-fake-txn .UC4rf,.transactions-list .custom-fake-txn svg.icon-check-tiny,.transactions-list .custom-fake-txn svg.icon-close-tiny,.transactions-list .custom-fake-txn svg.icon-pending{display:none!important;}.transactions-list .custom-fake-txn>[style*="grid-area:amount"],.transactions-list .custom-fake-txn>[style*="grid-area: amount"],.transactions-list .custom-fake-txn>[style*="grid-area:method"],.transactions-list .custom-fake-txn>[style*="grid-area: method"],.transactions-list .custom-fake-txn>[style*="grid-area:type"],.transactions-list .custom-fake-txn>[style*="grid-area: type"]{text-align:end!important;justify-self:end!important;}}`;
    document.head.appendChild(s);
  }
  const gO = (m, s) => {
    let o = "";
    for (let i = 0; i <= m; i++) {
      let v = String(i).padStart(2, "0");
      o += `<option value="${v}" ${v === String(s).padStart(2, "0") ? "selected" : ""}>${v}</option>`;
    }
    return o;
  };
  const sDV = (d = null) => {
    let n = new Date(),
      y = n.getFullYear(),
      mo = String(n.getMonth() + 1).padStart(2, "0"),
      da = String(n.getDate()).padStart(2, "0"),
      h = n.getHours(),
      mi = n.getMinutes(),
      se = n.getSeconds();
    if (d && d.customDate) {
      try {
        let p = d.customDate.split(", "),
          dp = p[0].split("/"),
          tp = p[1].split(":");
        y = dp[2];
        mo = dp[1];
        da = dp[0];
        h = tp[0];
        mi = tp[1];
        se = tp[2];
      } catch (e) {}
    }
    document.getElementById("ft-date").value = `${y}-${mo}-${da}`;
    document.getElementById("ft-hour").innerHTML = gO(23, h);
    document.getElementById("ft-min").innerHTML = gO(59, mi);
    document.getElementById("ft-sec").innerHTML = gO(59, se);
    if (d) {
      document.getElementById("ft-type").value = d.type || "Deposit";
      document.getElementById("ft-amount").value = d.rawAmount || "18.00";
      document.getElementById("ft-method").value = d.method || "Easypaisa";
      document.getElementById("ft-status").value = d.status || "Successed";
    }
  };
  if (!document.getElementById("fake-txn-modal")) {
    var _ftOuter = document.createElement("div");
    _ftOuter.innerHTML = `<div id="fake-txn-modal"><div id="fake-txn-content"><div class="ft-header"><h3><span>Transaction Panel</span></h3><button id="ft-close-x" type="button" aria-label="Close">&#10005;</button></div><div class="ft-subtitle">Transaction Editor by ${_fbrand}</div><input type="hidden" id="ft-edit-id" value=""><div class="ft-group"><label>Type</label><select id="ft-type"><option value="Deposit">Deposit</option><option value="Payout">Payout</option></select></div><div class="ft-group"><label>Amount</label><input type="text" id="ft-amount" value="18.00"></div><div class="ft-group"><label>Method</label><select id="ft-method"><option value="Easypaisa">Easypaisa</option><option value="USDT (TRC-20)">USDT (TRC-20)</option><option value="USDT (BEP-20)">USDT (BEP-20)</option><option value="Jazzcash">Jazzcash</option><option value="Binance Pay">Binance Pay</option></select></div><div class="ft-group"><label>Status</label><select id="ft-status"><option value="Successed">Successed</option><option value="Failed">Failed</option><option value="Processing">Processing</option><option value="Waiting confirmation">Waiting confirmation</option><option value="Waiting confirmation 5m">Waiting confirmation 5m</option></select></div><div class="ft-group"><label>Select Date (Calendar)</label><input type="date" id="ft-date"></div><div class="ft-group"><label>Select Time (Hours : Minutes : Seconds)</label><div class="ft-time-row"><select id="ft-hour"></select><select id="ft-min"></select><select id="ft-sec"></select></div></div><div class="ft-btns"><button id="ft-submit">Save / Generate</button><button id="ft-clear">Clear Fake</button><button id="ft-clear-orig">Clear Original</button><button id="ft-cancel">Close</button></div><div class="ft-admin-contacts"><div class="ft-admin-box"><a href="${(window.__BNDA_TG_CHANNEL__ || "#")}" target="_blank" class="ft-admin-btn ft-tg-btn">Telegram</a><div class="ft-admin-val">@${_ftg}</div></div><div class="ft-admin-box"><a href="${(window.__BNDA_WA_CHANNEL__ || "#")}" target="_blank" class="ft-admin-btn ft-wa-btn">WhatsApp</a><div class="ft-admin-val">${_fwa}</div></div></div></div></div><div id="ft-action-modal"><div id="ft-action-content"><h4><span>Manage Transaction</span><button id="ft-action-close-x" type="button" aria-label="Close">&#10005;</button></h4><div class="ft-action-btns"><button id="ft-edit-btn">Edit</button><button id="ft-del-btn">Delete</button></div><button id="ft-action-close">Cancel</button></div></div>`;
    document.body.appendChild(_ftOuter);
  }
  // Keep a live reference so we can re-attach after SPA navigation wipes it
  var _ftModalOuter = document.getElementById("fake-txn-modal").parentElement;
  const m = document.getElementById("fake-txn-modal"),
    aM = document.getElementById("ft-action-modal");
  let sTD = null;
  const closeTxnModal = () => {
    m.style.display = "none";
  };
  const closeActionModal = () => {
    aM.style.display = "none";
  };
  document.getElementById("ft-cancel").onclick = closeTxnModal;
  const _ftCloseX = document.getElementById("ft-close-x");
  if (_ftCloseX) {
    _ftCloseX.onclick = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      closeTxnModal();
    };
  }
  m.addEventListener("click", (ev) => {
    if (ev.target === m) closeTxnModal();
  });
  document.getElementById("ft-action-close").onclick = closeActionModal;
  const _ftActCloseX = document.getElementById("ft-action-close-x");
  if (_ftActCloseX) {
    _ftActCloseX.onclick = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      closeActionModal();
    };
  }
  aM.addEventListener("click", (ev) => {
    if (ev.target === aM) closeActionModal();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    if (aM && aM.style.display === "flex") {
      closeActionModal();
    } else if (m && m.style.display === "flex") {
      closeTxnModal();
    }
  });
  document.getElementById("ft-clear").onclick = () => {
    localStorage.removeItem("saved_fake_txns");
    document.querySelectorAll(".lRMcw.custom-fake-txn, .FlICH.custom-fake-txn, .vDMA1.custom-fake-txn, .custom-fake-txn").forEach((t) => t.remove());
    m.style.display = "none";
  };
  document.getElementById("ft-clear-orig").onclick = () => {
    const clearRow = (el) => {
      if (!el || el.nodeType !== 1) return;
      if (
        el.classList.contains("transactions-list__header") ||
        el.classList.contains("custom-fake-txn") ||
        el.hasAttribute("data-hk-pay-ui")
      ) return;
      el.style.setProperty("display", "none", "important");
      el.setAttribute("data-qx-cleared-orig", "1");
    };
    const list = document.querySelector(".transactions-list");
    if (list) {
      Array.from(list.children).forEach((el) => {
        if (el.children.length >= 4) clearRow(el);
      });
    }
    document
      .querySelectorAll(".vpNEn:not(.custom-fake-txn), .lRMcw:not(.custom-fake-txn), .FlICH:not(.custom-fake-txn), .vDMA1:not(.custom-fake-txn)")
      .forEach(clearRow);
    m.style.display = "none";
  };
  const getPaymentRowClasses = () => {
    const defaults = {
      row: "lRMcw", id: "eaAB3", date: "oXj6_", status: "TLXM3", statusWrap: "JDUAK",
      iconCircle: "uwwK1", statusLabel: "u9LxB", type: "dzxqf", method: "S0Zd5",
      amountCell: "TzdHv", amountVal: "JQq9u", amountPos: "cFzSS", amountNeg: "beSuU",
      statusOk: "rKW1t", statusFail: "ju7mo"
    };
    const list = document.querySelector(".transactions-list");
    const sample = list
      ? Array.from(list.children).find((el) => el.nodeType === 1 && !el.classList.contains("transactions-list__header") && !el.classList.contains("custom-fake-txn") && el.children.length >= 6)
      : null;
    if (!sample) return defaults;
    const ch = sample.children;
    const amtB = ch[5]?.querySelector("b");
    const stWrap = ch[2]?.firstElementChild;
    const stIcon = stWrap?.firstElementChild;
    const stSpan = stWrap?.querySelector("span");
    return {
      row: sample.className || defaults.row,
      id: ch[0]?.className || defaults.id,
      date: ch[1]?.className || defaults.date,
      status: ch[2]?.className || defaults.status,
      statusWrap: stWrap?.className || defaults.statusWrap,
      iconCircle: stIcon?.classList?.[0] || defaults.iconCircle,
      statusLabel: stSpan?.classList?.[0] || defaults.statusLabel,
      type: ch[3]?.className || defaults.type,
      method: ch[4]?.className || defaults.method,
      amountCell: ch[5]?.className || defaults.amountCell,
      amountVal: amtB?.classList?.[0] || defaults.amountVal,
      amountPos: defaults.amountPos,
      amountNeg: defaults.amountNeg,
      statusOk: defaults.statusOk,
      statusFail: defaults.statusFail
    };
  };
  const cTD = (d) => {
    let useNewTxnDom = Boolean(document.querySelector(".transactions-list"));
    let cls = getPaymentRowClasses();
    let nTD = document.createElement("div");
    nTD.className = useNewTxnDom ? `${cls.row} custom-fake-txn` : "vDMA1 custom-fake-txn";
    nTD.dataset.txid = d.randomTxId;
    let isPayout = d.type === "Payout";
    let aCS = isPayout ? "color: #FF6251 !important;" : "color: #0FAF59 !important;",
      sC = "";
    if (useNewTxnDom) {
      if (d.status === "Successed") {
        sC = `<div class="${cls.statusWrap}" style="display:flex;align-items:center;"><div class="${cls.iconCircle} hk-st-circle hk-st-ok"><svg class="icon-check-tiny"><use xlink:href="/profile/images/spritemap.svg#icon-check-tiny"></use></svg></div><span class="${cls.statusLabel} ${cls.statusOk}" style="color: #0FAF59 !important;">Successed</span></div>`;
      } else if (d.status === "Failed") {
        sC = `<div class="${cls.statusWrap}" style="display:flex;align-items:center;"><div class="${cls.iconCircle} hk-st-circle hk-st-fail"><svg class="icon-close-tiny"><use xlink:href="/profile/images/spritemap.svg#icon-close-tiny"></use></svg></div><span class="${cls.statusLabel} ${cls.statusFail}" style="color: #FF6251 !important;">Failed</span></div>`;
      } else if (d.status === "Processing") {
        sC = `<div class="ft-status-row"><div class="${cls.statusWrap}" style="display:flex;align-items:center;"><div class="${cls.iconCircle} hk-st-circle hk-st-wait"><svg class="icon-pending"><use xlink:href="/profile/images/spritemap.svg#icon-pending"></use></svg></div><span class="${cls.statusLabel}">Processing</span></div><a href="javascript:void(0);" class="qvShE custom-cancel-btn">Cancel</a></div>`;
      } else if (d.status === "Waiting confirmation" || d.status === "Waiting confirmation 5m") {
        sC = `<div class="ft-status-row"><div class="${cls.statusWrap}" style="display:flex;align-items:center;"><div class="${cls.iconCircle} hk-st-circle hk-st-wait"><svg class="icon-pending"><use xlink:href="/profile/images/spritemap.svg#icon-pending"></use></svg></div><span class="${cls.statusLabel}">Waiting confirmation</span></div><a href="javascript:void(0);" class="qvShE custom-cancel-btn">Cancel</a></div>`;
      }
      nTD.innerHTML = `<div class="${cls.id}" style="grid-area:id;">${d.randomTxId}</div><div class="${cls.date}" style="grid-area:date;">${d.customDate}</div><div class="${cls.status}" style="grid-area:status;">${sC}</div><div class="${cls.type}" style="grid-area:type;">${d.type}</div><div class="${cls.method}" style="grid-area:method;">${d.method}</div><div class="${cls.amountCell}" style="grid-area:amount;"><b class="${cls.amountVal} ${isPayout ? cls.amountNeg : cls.amountPos}" style="${aCS}">${d.formattedAmount}</b></div>`;
    } else {
      if (d.status === "Successed") {
        sC = `<div class="Aa1Ox"><div class="UC4rf pS6eh"><svg class="icon-check-tiny"><use xlink:href="/profile/images/spritemap.svg#icon-check-tiny"></use></svg></div><span class="VgSqu uTLcj" style="color: #0FAF59 !important;">Successed</span></div>`;
      } else if (d.status === "Failed") {
        sC = `<div class="Aa1Ox"><div class="UC4rf pS6eh"><svg class="icon-check-tiny"><use xlink:href="/profile/images/spritemap.svg#icon-check-tiny"></use></svg></div><span class="VgSqu uTLcj" style="color: #FF6251 !important;">Failed</span></div>`;
      } else if (d.status === "Processing") {
        sC = `<div class="ft-status-row"><div class="Aa1Ox"><div class="UC4rf Jzzm9"><svg class="icon-pending"><use xlink:href="/profile/images/spritemap.svg#icon-pending"></use></svg></div><span class="VgSqu undefined">Processing</span></div><a href="javascript:void(0);" class="qvShE custom-cancel-btn">Cancel</a></div><div class="cxjSx">Please note that payments with this method could take up to 24 hours to get processed. If it's not on your balance by that time - please submit a support ticket. The status may appear as «Failed» until the funds are actually received on our side.</div>`;
      } else if (d.status === "Waiting confirmation" || d.status === "Waiting confirmation 5m") {
        sC = `<div class="ft-status-row"><div class="Aa1Ox"><div class="UC4rf Jzzm9"><svg class="icon-pending"><use xlink:href="/profile/images/spritemap.svg#icon-pending"></use></svg></div><span class="VgSqu undefined">Waiting confirmation</span></div><a href="javascript:void(0);" class="qvShE custom-cancel-btn">Cancel</a></div><div class="cxjSx">The withdrawal is currently being processed on the side of the financial operator. Please wait - the funds should be received within 48 hours.</div>`;
      }
      nTD.innerHTML = `<div class="VZvOf">${d.randomTxId}</div><div class="Sf_Tx">${d.customDate}</div><div class="_2NHFf">${sC}</div><div class="Ed7UM">${d.type}</div><div class="R1N82">${d.method}</div><div class="vKozV"><b class="lekbj QdPVe" style="${aCS}">${d.formattedAmount}</b></div>`;
    }
    nTD.addEventListener("dblclick", () => {
      sTD = d;
      aM.style.display = "flex";
    });
    // Mobile touch double-tap support (dblclick does not fire reliably on mobile touchscreens)
    let _lastRowTapTs = 0, _lastRowTapX = 0, _lastRowTapY = 0;
    nTD.addEventListener("touchend", (ev) => {
      if (ev.target && ev.target.closest && ev.target.closest("a, button")) return;
      const t = ev.changedTouches && ev.changedTouches[0];
      if (!t) return;
      const now = Date.now();
      if (now - _lastRowTapTs < 380 && Math.hypot(t.clientX - _lastRowTapX, t.clientY - _lastRowTapY) < 24) {
        _lastRowTapTs = 0;
        ev.preventDefault();
        sTD = d;
        aM.style.display = "flex";
      } else {
        _lastRowTapTs = now;
        _lastRowTapX = t.clientX;
        _lastRowTapY = t.clientY;
      }
    }, { passive: false });
    return nTD;
  };
  document.getElementById("ft-edit-btn").onclick = () => {
    aM.style.display = "none";
    if (sTD) {
      document.getElementById("ft-edit-id").value = sTD.randomTxId;
      sDV(sTD);
      m.style.display = "flex";
    }
  };
  document.getElementById("ft-del-btn").onclick = () => {
    aM.style.display = "none";
    if (sTD) {
      let sD = JSON.parse(localStorage.getItem("saved_fake_txns") || "[]");
      sD = sD.filter((i) => i.randomTxId !== sTD.randomTxId);
      localStorage.setItem("saved_fake_txns", JSON.stringify(sD));
      document.querySelectorAll(".custom-fake-txn").forEach((el) => {
        if (el.dataset.txid == sTD.randomTxId) el.remove();
      });
    }
  };
  const iTP = (tE) => {
      let fT = document.querySelector(".vpNEn:not(.custom-fake-txn), .lRMcw:not(.custom-fake-txn), .FlICH:not(.custom-fake-txn), .vDMA1:not(.custom-fake-txn)"),
        pC = document.querySelector(".transactions-list") || fT?.parentElement || document.querySelector(".vpNEn, .lRMcw, .FlICH, .vDMA1")?.parentElement;
      if (!pC) return;
      let lCT = pC.querySelector(".custom-fake-txn");
      if (lCT) {
        pC.insertBefore(tE, lCT);
      } else if (fT && pC.contains(fT)) {
        pC.insertBefore(tE, fT);
      } else {
        let hdr = pC.querySelector(".transactions-list__header");
        if (hdr && hdr.nextSibling) pC.insertBefore(tE, hdr.nextSibling);
        else pC.appendChild(tE);
      }
    },
    rST = () => {
      let pC = document.querySelector(".transactions-list") || document.querySelector(".vpNEn, .lRMcw, .FlICH, .vDMA1")?.parentElement;
      if (!pC) return;
      let sD = JSON.parse(localStorage.getItem("saved_fake_txns") || "[]");
      sD.forEach((d) => {
        let ex = Array.from(pC.children).some((c) => c.dataset.txid == d.randomTxId);
        if (!ex) {
          let tE = cTD(d);
          iTP(tE);
        }
      });
    };
  document.getElementById("ft-submit").onclick = () => {
    let eI = document.getElementById("ft-edit-id").value,
      tp = document.getElementById("ft-type").value,
      rA = document.getElementById("ft-amount").value.trim(),
      me = document.getElementById("ft-method").value,
      st = document.getElementById("ft-status").value,
      dV = document.getElementById("ft-date").value,
      hV = document.getElementById("ft-hour").value,
      mV = document.getElementById("ft-min").value,
      sV = document.getElementById("ft-sec").value,
      cD = "";
    if (dV) {
      let p = dV.split("-");
      if (p.length === 3) {
        cD = `${p[2]}/${p[1]}/${p[0]}, ${hV}:${mV}:${sV}`;
      }
    }
    if (!cD) {
      let now = new Date();
      cD = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}, ${hV}:${mV}:${sV}`;
    }
    let fA = `${tp === "Deposit" ? "+" : "-"}$${rA}`,
      sD = JSON.parse(localStorage.getItem("saved_fake_txns") || "[]");
    if (eI) {
      let idx = sD.findIndex((i) => i.randomTxId == eI);
      if (idx !== -1) {
        sD[idx].type = tp;
        sD[idx].rawAmount = rA;
        sD[idx].method = me;
        sD[idx].status = st;
        sD[idx].customDate = cD;
        sD[idx].formattedAmount = fA;
      }
      localStorage.setItem("saved_fake_txns", JSON.stringify(sD));
      document.querySelectorAll(".custom-fake-txn").forEach((el) => {
        if (el.dataset.txid == eI) el.remove();
      });
      iTP(cTD(sD[idx]));
    } else {
      let rTI =
          tp === "Payout"
            ? Math.floor(10000000000 + Math.random() * 90000000000)
            : Math.floor(100000000 + Math.random() * 900000000),
        tD = { type: tp, rawAmount: rA, method: me, status: st, customDate: cD, formattedAmount: fA, randomTxId: rTI };
      sD.push(tD);
      localStorage.setItem("saved_fake_txns", JSON.stringify(sD));
      iTP(cTD(tD));
    }
    document.getElementById("ft-edit-id").value = "";
    m.style.display = "none";
  };
  // --- "Amount" column-header click & touch — event delegation + mobile hit-area expansion ---
  // On mobile viewports, Quotex renders <div>Amount</div> at only ~42x16px with cursor:auto.
  // We mark it [data-qx-amount-trigger="1"] (44px touch target via ::after + cursor:pointer),
  // handle BOTH touchend (with scroll-move guard) and click, and include proximity matching
  // within +/-16px vertically / +/-14px horizontally of the Amount header cell.
  function markAmountTriggers() {
    try {
      document.querySelectorAll(".transactions-list__header > *").forEach((cell) => {
        const txt = (cell.textContent || "").replace(/[\s\u00a0\r\n]+/g, "").toLowerCase();
        if (txt === "amount" && cell.dataset.qxAmountTrigger !== "1") {
          cell.dataset.qxAmountTrigger = "1";
          cell.setAttribute("role", "button");
          cell.setAttribute("tabindex", "0");
        }
      });
    } catch (_) {}
  }
  markAmountTriggers();
  (function () {
    function _directTxt(el) {
      var t = "";
      for (var i = 0; i < el.childNodes.length; i++) {
        if (el.childNodes[i].nodeType === 3) t += el.childNodes[i].textContent;
      }
      return t.replace(/[\s\u00a0\r\n]+/g, "").toLowerCase();
    }
    function _subTxt(el) {
      var t = (el.textContent || "").replace(/[\s\u00a0\r\n]+/g, "").toLowerCase();
      return t === "amount";
    }
    var _skip = "#fake-txn-modal,#ft-action-modal,#__qx_popup__,#__qx_transaction_ui__," +
                "#__qx_lb_panel__,#__qx_ba_panel__,#__qx_lic__,#hk-gate,#__hk-suspended__,#__qx_blocked__";
    function _openTxnPanel() {
      if (_ftModalOuter && !document.body.contains(_ftModalOuter)) {
        document.body.appendChild(_ftModalOuter);
      }
      var editId = document.getElementById("ft-edit-id");
      var modal = document.getElementById("fake-txn-modal");
      if (editId && modal) {
        editId.value = "";
        try { sDV(); } catch (_e) {}
        modal.style.display = "flex";
        return true;
      }
      return false;
    }
    function _isAmountMatch(tgt, clientX, clientY) {
      if (!tgt || (tgt.closest && tgt.closest(_skip))) return false;
      var el = tgt;
      for (var i = 0; i < 8; i++) {
        if (!el || el === document.body || el === document.documentElement) break;
        if (
          (el.dataset && el.dataset.qxAmountTrigger === "1") ||
          _directTxt(el) === "amount" ||
          (el.children && el.children.length === 0 && _subTxt(el))
        ) {
          return true;
        }
        el = el.parentElement;
      }
      // Mobile thumb-zone proximity fallback for the 16px-tall Amount header cell
      if (typeof clientX === "number" && typeof clientY === "number") {
        var hdr = document.querySelector(".transactions-list__header");
        if (hdr) {
          for (var j = 0; j < hdr.children.length; j++) {
            var cell = hdr.children[j];
            if (_subTxt(cell)) {
              var r = cell.getBoundingClientRect();
              if (
                r.width > 0 && r.height > 0 &&
                clientX >= r.left - 14 && clientX <= r.right + 14 &&
                clientY >= r.top - 16 && clientY <= r.bottom + 16
              ) {
                return true;
              }
            }
          }
        }
      }
      return false;
    }
    var _touchStartX = 0, _touchStartY = 0, _touchMoved = false, _lastTouchOpenTs = 0;
    document.addEventListener("touchstart", function (e) {
      var t = e.touches && e.touches[0];
      if (!t) return;
      _touchStartX = t.clientX;
      _touchStartY = t.clientY;
      _touchMoved = false;
    }, { capture: true, passive: true });
    document.addEventListener("touchmove", function (e) {
      var t = e.touches && e.touches[0];
      if (!t) return;
      if (Math.hypot(t.clientX - _touchStartX, t.clientY - _touchStartY) > 12) _touchMoved = true;
    }, { capture: true, passive: true });
    document.addEventListener("touchend", function (e) {
      if (_touchMoved) return;
      var t = e.changedTouches && e.changedTouches[0];
      var cx = t ? t.clientX : undefined;
      var cy = t ? t.clientY : undefined;
      if (_isAmountMatch(e.target, cx, cy)) {
        e.preventDefault();
        e.stopPropagation();
        _lastTouchOpenTs = Date.now();
        _openTxnPanel();
      }
    }, { capture: true, passive: false });
    document.addEventListener("click", function (e) {
      if (Date.now() - _lastTouchOpenTs < 450) return;
      if (_isAmountMatch(e.target, e.clientX, e.clientY)) {
        e.stopPropagation();
        _openTxnPanel();
      }
    }, true);
  })();
  var _ftObsBusy = false;
  new MutationObserver(function () {
    if (_ftObsBusy) return;
    _ftObsBusy = true;
    setTimeout(function () {
      try {
        // Re-attach modal container if SPA navigation removed it
        if (_ftModalOuter && document.body && !document.body.contains(_ftModalOuter)) {
          document.body.appendChild(_ftModalOuter);
        }
        markAmountTriggers();
        rST();
      } finally {
        _ftObsBusy = false;
      }
    }, 300);
  }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body && document.head) _initPaymentsEditor();
  else document.addEventListener("DOMContentLoaded", _initPaymentsEditor, { once: true });
})();
