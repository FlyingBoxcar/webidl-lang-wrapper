DocumentReadyState = { "loading":'', "interactive":'', "complete":'' },
DocumentVisibilityState = { "visible":'', "hidden":'' }
Document includes GlobalEventHandlers
Document =  {
    constructor(){},
    parseHTMLUnsafe(html,  ParseHTMLUnsafeOptions){},
    parseHTML(html , SetHTMLOptions ){},

  // resource metadata management
  /*[PutForwards=href, LegacyUnforgeable]*/   get Location(){ return location},
    domain: undefined,
     get referrer(){return referrer},
    cookie: undefined,
     get lastModified(){return lastModified},
    get DocumentReadyState(){ return readyState},

  // DOM tree accessors
  get name(){return name},
  /*[CEReactions]*/   title : "",
  /*[CEReactions]*/   dir : "",
  /*[CEReactions]*/  get HTMLElement(){return body},
    get HTMLHeadElement(){ return head},
  /*[SameObject]*/   get HTMLCollection(){ return images},
  /*[SameObject]*/   get HTMLCollection(){ return embeds},
  /*[SameObject]*/   get HTMLCollection(){ return plugins},
  /*[SameObject]*/   get HTMLCollection(){ return links},
  /*[SameObject]*/   get HTMLCollection(){ return forms},
  /*[SameObject]*/   get HTMLCollection(){ return scripts},
    getElementsByName(elementName){},
    get HTMLOrSVGScriptElement(){ return currentScript}, // classic scripts in a document tree only

  // dynamic markup insertion
  /*[CEReactions]*/  open(  unused1, unused2){},// both arguments are ignored
    open( url,  name,  features){},
  /*[CEReactions]*/  close(){},
  /*[CEReactions]*/  write(text){},
  /*[CEReactions]*/  writeln(text){},

  // user interaction
    get WindowProxy(){ return defaultView},
   hasFocus(){},
  /*[CEReactions]*/   designMode : "",
     get hidden(){return hidden},
    get DocumentVisibilityState(){ return visibilityState},

}
Window = {
   __proto__: EventTarget,
  // the current browsing context
   get WindowProxy(){return window},
  get WindowProxy(){ return self},
   get Document(){ return Document},
   close(){},
    get closed(){return closed},

  // other browsing contexts
    opener: undefined,
    get WindowProxy(){ return parent},
    open(url,   target,  features){},

}
 
