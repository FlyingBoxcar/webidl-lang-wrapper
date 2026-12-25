import{ open } from 'fs/promises'
const fd = await open("in.txt")
let tokens = [];
let position = -1;
let positionOfTerminator = 0;

function checkchar(chr){
    return(    chr == "*" 
            || chr == ' ' || chr == '+' || chr == '-'
            || chr == '*' || chr == '/' || chr == ','
            || chr == ';' || chr == '%' || chr == '>'
            || chr == '<' || chr == '=' || chr == '('
            || chr == ')' || chr == '[' || chr == ']'
            || chr == '{' || chr == '}' || chr == '\n' || chr == ':')
}

function checkkeyword(word){
    return (word === 'if'|| word === 'while' || word === 'for')
}

do {
    const onecharFromFile = await fd.read(Buffer.alloc(1),0,1,null);
    position++;
    //console.log(Object(onecharFromFile.buffer.toString()))

    let bytesbeforespace = position-positionOfTerminator
    if(onecharFromFile.buffer.toString() == ' ' || onecharFromFile.buffer.toString() == '\n' || onecharFromFile.bytesRead == 0 || onecharFromFile.buffer.toString()==';'){
            let wordFromTerminatortoNextTerminator = await fd.read(Buffer.alloc(bytesbeforespace),0,bytesbeforespace,positionOfTerminator); //INITALLY 0 
            if(checkkeyword(wordFromTerminatortoNextTerminator.buffer.toString()) === true){
                let keyword = Object(`\nWord: ${wordFromTerminatortoNextTerminator.buffer.toString()}`)
                tokens = tokens + keyword
            }
            else if (checkchar(wordFromTerminatortoNextTerminator.buffer.toString()) === true){
                let char = Object(`\nChar: ${wordFromTerminatortoNextTerminator.buffer.toString()}`)
                tokens = tokens + char
            }
            else{
                if(wordFromTerminatortoNextTerminator.buffer.toString() == ''){
                }
                else{
            
                    let objectifiedWFTtNT = Object('\nIdentifier: ' + wordFromTerminatortoNextTerminator.buffer.toString())
                    tokens = tokens + objectifiedWFTtNT
                    //console.log(objectifiedWFTtNT)

                }
            }
        positionOfTerminator = positionOfTerminator+1 + wordFromTerminatortoNextTerminator.bytesRead
    }
    if(onecharFromFile.buffer.toString() == ' '){
        let whitespace = Object(`\nwhitespace: whitespace`)
        tokens = tokens + whitespace
    }
    if(onecharFromFile.buffer.toString() == '\n'){
        let whitespace = Object(`\nnewline: newline`)
        tokens = tokens + whitespace
    }
    if(onecharFromFile.buffer.toString() == ';'){
        let semicolon = Object(`\nsemicolon: semicolon`)
        tokens = tokens + semicolon
    }
     if (onecharFromFile.bytesRead == 0){
        //console.log(tokens);
        break;
    }

}while(1)
fd.close()
export {tokens}