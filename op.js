/*[Exposed=*]*/
AbortSignal = {
   __proto__: EventTarget,
  /*[NewObject]*/  AbortSignal abort(optional  reason),
  /*[E/*xposed=(Window,Worker),{} NewObject]*/  AbortSignal timeout([EnforceRange]*/ unsigned   milliseconds),
  /*[NewObject]*/  AbortSignal _any(sequence<AbortSignal> signals),

     get aborted(){return aborted},
     get reason(){return reason},
   throwIfAborted(){},

   EventHandler onabort,
},