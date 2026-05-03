const ucFirst = (string: any) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

const strLimit = (string: any, limit: number) => {
  if (string !== undefined && string.length > limit) {
    return string.substring(0, limit) + "...";
  } else {
    return string;
  }
};

function nl2br(str: string, is_xhtml = false) {
  if (typeof str === "undefined" || str === null) return "";

  var breakTag = is_xhtml ? "<br />" : "<br>";
  return (str + "").replace(
    /([^>\r\n]?)(\r\n|\n\r|\r|\n)/g,
    "$1" + breakTag + "$2"
  );
}

const chunkData = (array: any, chunkSize: number) => {
  const chunks = [];
  for (let i = 0; i < array?.length; i += chunkSize) {
    chunks.push(array.slice(i, i + chunkSize));
  }
  return chunks;
};

const base64ToFile = (base64String:any, fileName:any) =>{
  let arr = base64String.split(",");
  let mime = arr[0].match(/:(.*?);/)[1];
  let bstr = atob(arr[1]);
  let n = bstr.length;
  let u8arr = new Uint8Array(n);
  
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  
  return new File([u8arr], fileName, { type: mime });
}


export { ucFirst, strLimit, nl2br, chunkData, base64ToFile };
