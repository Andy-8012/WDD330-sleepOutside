import { loadTemplate, renderHTML } from "./utils.mjs";
async function loadHeaderAndFooter(){

const headerTemplate = await loadTemplate(`/partials/header.html`)
const footerTemplate = await loadTemplate(`/partials/footer.html`)

renderHTML("#main-header", headerTemplate);
renderHTML("#main-footer", footerTemplate);
}
loadHeaderAndFooter();