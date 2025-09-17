// wrapper for querySelector...returns matching element
export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}
// or a more concise version if you are into that sort of thing:
// export const qs = (selector, parent = document) => parent.querySelector(selector);

// retrieve data from localstorage
export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}
// save data to local storage
export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
// set a listener for both touchend and click
export function setClick(selector, callback) {
  qs(selector).addEventListener("touchend", (event) => {
    event.preventDefault();
    callback();
  });
  qs(selector).addEventListener("click", callback);
}
//loads the template for our items in the js
 export async function loadTemplate(path){
  const res = await fetch(path);
  const string = await res.text();
  return string;
 }
 export function renderHTML(selector, template, callback,data) {
  const element = qs(selector);
  element.innerHTML = template;
  //adding for cart dynamic load
  if (callback){
    callback(data);
  }
}