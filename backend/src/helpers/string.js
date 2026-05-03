const { InvoiceNumber } = require("invoice-number");
var moment = require("moment");
exports.arrayColumn = (array, column) => array.map(item => item[column]);
exports.parseBool = (data) => data.toLowerCase() == 'true';

exports.clean = (obj) => {
    for (var propName in obj) {
        if (obj[propName] === null || obj[propName] === undefined || obj[propName] === '') {
            delete obj[propName];
        }
    }
    return obj
}



exports.generateOTP = (length) => {
    const otp = Math.floor(Math.pow(10, length - 1) + Math.random() * Math.pow(10, length) - Math.pow(10, length - 1)).toString();
    return otp
}

exports.randomInt = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

exports.convertToSlug = text => {
    return text.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "") + '-' + Math.ceil(Math.random() * 100000);
}

exports.randomString = length => {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    let counter = 0;
    while (counter < length) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
        counter += 1;
    }
    return result;
}

exports.generateSerise = (last_order) => {
    var lastorderId = "000001";
    var year = moment(new Date()).format("YY");
    if (last_order) {
        var orderid = last_order.substring(2);
        lastorderId = InvoiceNumber.next(orderid);
    }
    return String(year + lastorderId);
  }

exports.generateBusinessId = (last_order) => {
    var lastorderId = "00001";
    var year = moment(new Date()).format("YYMM");
    if (last_order) {
        var orderid = last_order.substring(4);
        lastorderId = InvoiceNumber.next(orderid);
    }
    return String(year + lastorderId);
  }

