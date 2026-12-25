/*[Global=Window,
 Exposed=Window,
 LegacyUnenumerableNamedProperties]*/
Window = {
   __proto__: EventTarget,
  // the current browsing context
  /*[LegacyUnforgeable]*/   get WindowProxy(){ return window},
  /*[Replaceable]*/   get WindowProxy(){ return self},
  /*[LegacyUnforgeable]*/   get Document(){ return document},
    name : "", 
  /*[PutForwards=href, LegacyUnforgeable]*/   get Location(){ return location},
    get History(){ return history},
  /*[Replaceable]*/   get Navigation(){ return navigation},
    get CustomElementRegistry(){ return customElements},
  /*[Replaceable]*/   get BarProp(){ return locationbar},
  /*[Replaceable]*/   get BarProp(){ return menubar},
  /*[Replaceable]*/   get BarProp(){ return personalbar},
  /*[Replaceable]*/   get BarProp(){ return scrollbars},
  /*[Replaceable]*/   get BarProp(){ return statusbar},
  /*[Replaceable]*/   get BarProp(){ return toolbar},
    status : "",
   close(){},
     get closed(){return closed},
   stop(){},
   focus(){},
   blur(){},

  // other browsing contexts
  /*[Replaceable]*/   get WindowProxy(){ return frames},
  /*[Replaceable]*/   get unsigned(){  return length},
  /*[LegacyUnforgeable]*/   get WindowProxy(){ return top},
    opener: undefined,
  /*[Replaceable]*/   get WindowProxy(){ return parent},
    get Element(){ return frameElement},
   open(url,   target,  /*[LegacyNullToEmptyString]*/  features){},

  // Since this is the global object, the IDL named getter adds a NamedPropertiesObject exotic
  //  on the prototype chain. Indeed, this does not make the global  an exotic object.
  // Indexed access is taken care of by the WindowProxy exotic object.
  get (name){return name},

  // the user agent
    get Navigator(){ return navigator},
  /*[Replaceable]*/   get Navigator(){ return clientInformation}, // legacy alias of .navigator
     get originAgentCluster(){return originAgentCluster},

  // user prompts
   alert(){},
   alert( message){},
   confirm(  message){},
   prompt(  message,   defaultval){},
   print(){},

   postMessage( message,  targetOrigin,  transfer = []){},
   postMessage( message,   options = {}){},

  // also has obsolete members
}
// Window includes GlobalEventHandlers,
// Window includes WindowEventHandlers,

StructuredSerializeOptions = {
  transfer: []
};
WindowPostMessageOptions = {
   __proto__:  StructuredSerializeOptions,
    targetOrigin: "/"
}

console.log(Window)