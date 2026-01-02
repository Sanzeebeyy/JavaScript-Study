console.log("Harry is a good teacher")
console.log("AjjuBhai is a bad teacher")


setTimeout(() => {
    console.log("I am timeout")
}, 0);

setTimeout(() => {
    console.log("I am timeout 1")
}, 0);


console.log("the end")

const callback =(aa)=> {
    console.log(aa)
}

const loadScript = (src,callback) =>{
    script = document.createElement("script")
    script.src = src;
    script.onload = callback("Harry")
    document.head.append(script)
}


loadScript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js",callback)