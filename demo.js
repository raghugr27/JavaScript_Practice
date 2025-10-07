function capitalizeWords(sentence) {
    // Your implementation
 return   sentence.trim().split(" ").filter(val=> val.trim()).map(val =>  val[0]?.toUpperCase()+(val.slice(1).toLowerCase())).join(" ")
}
console.log(capitalizeWords("   multiple     worDs"))