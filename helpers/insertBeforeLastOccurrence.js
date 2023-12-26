module.exports = function (strToFind, strToInsert) {
    var n = this.lastIndexOf(strToFind);
    if (n < 0) return this.toString();
    return this.substring(0, n) + strToInsert + this.substring(n);
}