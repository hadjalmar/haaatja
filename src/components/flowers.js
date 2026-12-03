
const API_URL = "http://192.168.3.20:3000/api/flowers";
async function Getflowers() {
const response = await fetch(API_URL) 
return response.json();   
}
async function PostFlowers(name,color,image,isAngiosperm) {
    const response = await fetch(API_URL,
        {
            method:"POST",
            headers:{"Content-type":"applicatio/json"},
            body:JSON.stringify({name,color,image,isAngiosperm})
        }
    );
    return response.json()
}
async function DeleteFlowers(id) {
    const response = await fetch(API_URL + "/"+id,{
        method:"DELETE"
    })
    return response.json();
}
export {PostFlowers,Getflowers}