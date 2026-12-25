import {tokens}  from '/Users/rnd/Desktop/prgs/js/jsl/sc.js'
let tokenslist = tokens
tokenslist = Object(tokenslist.split("\n"))
tokenslist.shift()
import {writeFile} from 'fs'
let output = [];

const webIDLTypes = [
        'interface','undefined','boolean' ,'byte','octet','short', "unsigned short", 'long', "unsigned long" ,"long long", "unsigned long long",
        'float', "unrestricted float",'double',"unrestricted double",'bigint', 'DOMString','ByteString', 'USVString','object','symbol', 'Interface', 'dictionary', 'any'
]
const disreguardable = {
    'attribute':'','readonly':'','semicolon': ';',
    isType(input){return webIDLTypes.includes(input)} 
}
const reguardable = {
     'newline': '\n',
     'whitespace':' ' 

}
function add(input){ output = output + input } 




for (let token in tokenslist){
    let tokenslistbuffer = Object(tokenslist[token].split(" ")[1])
    
    if(reguardable[tokenslistbuffer])
        { 
        add(reguardable[tokenslistbuffer]) 
        }
    else if(disreguardable[tokenslistbuffer] || disreguardable.isType(tokenslistbuffer))
        {
        /*Intentionally blank*/
        }
    else
        {
        add(tokenslistbuffer)
        }


}
writeFile("op.js", output, (err)=>{
    if (err) throw err;
})

//TBI
    // if(Object(outputbuffer).includes('(') && Object(outputbuffer).includes(')')){
    //             output = output + outputbuffer + '{}'
    //  }

//else{
//         let fourtokensbefore = outputbuffer[token-4]?.split(" ")[1]
//         if(outputbuffer[0]== '[' && outputbuffer[outputbuffer.length-1] == ']'){
//             output = output + "/*" + outputbuffer + "*/"
//         }
//         else if(outputbuffer[outputbuffer.length-1] == ']'){
//             let j = 0;
//             let len = 0;
//             while(outputbuffer[token-j].split(" ")[1][0] != '['){
        
//                 if (outputbuffer[token-j].split(" ")[1] == 'newline' || outputbuffer[token-j].split(" ")[1] == 'whitespace' || outputbuffer[token-j].split(" ")[1] == 'semicolon'){
//                     len++;
//                 }else{
//                     len = len + outputbuffer[token-j].split(" ")[1].length;
//                 }
//                 j++;
//             }
//             len = len + outputbuffer[token-j].split(" ")[1].length
//             output = output + outputbuffer
//             output = output.slice(undefined, output.length-len) + '/*' + output.slice(output.length-len, undefined) + '*/'

            
//         }
//         else if(fourtokensbefore == ':'){
//             output = output + outputbuffer
//             let len = 0;
//             for(let j = 0; j<6; j++){
//                 if (outputbuffer[token-j].split(" ")[1] == 'whitespace'){len++;}
//                 else{len = len + outputbuffer[token-j].split(" ")[1].length }
//             }
//             let outputUntilAssignment = output.slice(undefined, output.length-len)
//             let outputAfterAssignment = output.slice(output.slice(undefined,output.length+len).length-1, undefined) // -1 to preserve itself and a space before
//             output = outputUntilAssignment + outputAfterAssignment
//             output = output + `\n   __proto__: ${outputbuffer[token-2].split(" ")[1]},`
//         }
//         else if(iswebIDLType(outputbuffer) == true){
//             }
//         else{

//             let onetokenbefore = outputbuffer[token-2]?.split(" ")[1]
//             let twotokensbefore = outputbuffer[token-4]?.split(" ")[1]
//             let threetokensbefore = outputbuffer[token-6]?.split(" ")[1]
//             let fourtokensbefore = outputbuffer[token-8]?.split(" ")[1]
//             // console.log(outputbuffer, '\n')
//             if(iswebIDLType(onetokenbefore) && threetokensbefore == 'readonly' ){
//                 output = output + 'get ' +  outputbuffer + '(){'
//             }
//             if(onetokenbefore == 'attribute' && twotokensbefore == 'readonly'){
//                 output = output + 'get ' +  outputbuffer + '(){'

//             }

//             else if (threetokensbefore == 'readonly' || fourtokensbefore == 'readonly' ){
                
//                 output = output + 'return ' + outputbuffer + '}'
//             }
            
//             else if(iswebIDLType(onetokenbefore) == true){
//                 if(onetokenbefore == 'interface' || onetokenbefore == 'dictionary'){
//                     output = output.slice(undefined, output.length-1);
//                     output = output + outputbuffer +  " = ";
//                 }
//                 // else if(onetokenbefore == 'boolean'){
//                 //     console.log("ear")
//                 //     output = output + outputbuffer
//                 // }
//                 else if(onetokenbefore == 'DOMString'){
//                     output = output + outputbuffer;
//                     output = output + " : " + '""';
//                 }
//                 else{
//                     output = output + `${outputbuffer}`
//                 }
//             }
//             else{
//                     output = output + outputbuffer
//             }
//         }
//     }