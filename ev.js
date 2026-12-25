import {tokens} from '/Users/rnd/desktop/code/javascript/jsLexer/sc.js'
import {writeFile} from 'fs'
let output = [];
function iswebIDLType(input){
    return(
        input == 'interface'|| input == 'undefined' || input == 'boolean' 
        || input == 'byte' || input == 'octet' || input == 'short' 
        || input == "unsigned short" || input ==  'long' || input == "unsigned long" 
        || input == "long long" || input == "unsigned long long"
        || input == 'float' || input == "unrestricted float" || input == 'double' 
        || input == "unrestricted double" || input == 'bigint' || input == 'DOMString' 
        || input == 'ByteString' || input == 'USVString' || input == 'object' 
        || input ==  'symbol' || input == 'Interface' || input == 'dictionary' 
        || input == 'any' || input == 'partial' || input == 'static' || input == 'NodeList'
    )
}
let seperatedtokensbyline = Object(tokens.split("\n"))
seperatedtokensbyline.shift()


for (let i in seperatedtokensbyline) {
    let outputbuffer = Object(seperatedtokensbyline[i].split(" ")[1]) // test if need object or no
    // if(outputbuffer.indexOf("DOMString")){
    //     outputbuffer = outputbuffer.slice(undefined, outputbuffer.length-6)
    // }
    if(outputbuffer.indexOf("DOMString")){
        console.log(outputbuffer)
    }
    if(outputbuffer?.indexOf('?') != -1){
            outputbuffer = outputbuffer.slice(undefined, outputbuffer.length-1)
            console.log('ear\n\n')
        }
    if(outputbuffer == 'newline'){
         outputbuffer = '\n'
         output = output + outputbuffer
    }
    // if(outputbuffer == '('){
    //      output = output  + ' '
    // }
    else if(outputbuffer == 'whitespace'){
        outputbuffer = ' '
        output = output + outputbuffer
    }
    else if(outputbuffer == 'semicolon'){
        outputbuffer = ','
        output = output + outputbuffer
    }
    else if(outputbuffer == 'attribute' || outputbuffer == 'readonly'){
    }
    else if(outputbuffer.includes('(') && outputbuffer.includes(')')){
                output = output + outputbuffer + '{}'
     }
    else if(iswebIDLType(outputbuffer) == true){
        }
    else{
        let fourtokensbefore = seperatedtokensbyline[i-4]?.split(" ")[1]
        if(outputbuffer[0]== '[' && outputbuffer[outputbuffer.length-1] == ']'){
            output = output + "/*" + outputbuffer + "*/"
        }
        else if(outputbuffer[outputbuffer.length-1] == ']'){
            let j = 0;
            let len = 0;
            while(seperatedtokensbyline[i-j].split(" ")[1][0] != '['){
        
                if (seperatedtokensbyline[i-j].split(" ")[1] == 'newline' || seperatedtokensbyline[i-j].split(" ")[1] == 'whitespace' || seperatedtokensbyline[i-j].split(" ")[1] == 'semicolon'){
                    len++;
                }else{
                    len = len + seperatedtokensbyline[i-j].split(" ")[1].length;
                }
                j++;
            }
            len = len + seperatedtokensbyline[i-j].split(" ")[1].length
            output = output + outputbuffer
            output = output.slice(undefined, output.length-len) + '/*' + output.slice(output.length-len, undefined) + '*/'
            
        }
        else if(fourtokensbefore == ':'){
            output = output + outputbuffer
            let len = 0;
            for(let j = 0; j<6; j++){
                if (seperatedtokensbyline[i-j].split(" ")[1] == 'whitespace'){len++;}
                else{len = len + seperatedtokensbyline[i-j].split(" ")[1].length }
            }
            let outputUntilAssignment = output.slice(undefined, output.length-len)
            let outputAfterAssignment = output.slice(output.slice(undefined,output.length+len).length-1, undefined) // -1 to preserve itself and a space before
            output = outputUntilAssignment + outputAfterAssignment
            output = output + `\n   __proto__: ${seperatedtokensbyline[i-2].split(" ")[1]},`
        }
        else{

            let onetokenbefore = seperatedtokensbyline[i-2]?.split(" ")[1]
            let twotokensbefore = seperatedtokensbyline[i-4]?.split(" ")[1]
            let threetokensbefore = seperatedtokensbyline[i-6]?.split(" ")[1]
            let fourtokensbefore = seperatedtokensbyline[i-8]?.split(" ")[1]
            // console.log(onetokenbefore, twotokensbefore, threetokensbefore, fourtokensbefore, '\n')
            if(iswebIDLType(onetokenbefore) && threetokensbefore == 'readonly'){
                output = output + 'get ' +  outputbuffer + '(){'
                output = output + 'return ' + outputbuffer + '}'
            }

            else if(onetokenbefore == 'attribute' && twotokensbefore == 'readonly'){
                output = output + 'get ' +  outputbuffer + '(){'

            }

            else if (threetokensbefore == 'readonly' || fourtokensbefore == 'readonly' ){
                output = output + 'return ' + outputbuffer + '}'
            }
            else if(iswebIDLType(onetokenbefore) && threetokensbefore == 'readonly' ){
                 output = output + 'return ' + outputbuffer + '}'
            }
            
            else if(iswebIDLType(onetokenbefore) == true){
                if(onetokenbefore == 'interface' || onetokenbefore == 'dictionary'){
                    output = output.slice(undefined, output.length-1);
                    output = output + outputbuffer +  " = ";
                }
                // else if(onetokenbefore == 'boolean'){
                //     console.log("ear")
                //     output = output + outputbuffer
                // }
                else if(onetokenbefore == 'DOMString'){
                    output = output + outputbuffer;
                    output = output + " : " + '""';
                }
                else{
                    output = output + `${outputbuffer}`
                }
            }
            else{
                output = output + outputbuffer
                }
        }
    }
}
// console.log(Object(output))
writeFile("op.js", output, (err)=>{
    if (err) throw err;
})