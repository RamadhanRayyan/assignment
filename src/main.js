const URL = `https://v1.appbackend.io/v1/rows/0hpsmEEczZKC`

async function getData(URL) {
    try{
        const res = await fetch(URL)
        const data = await res.json()
        return data
    } catch (error) {
        console.log(error)
        return []

    }
}

async function main() {
    const products = await getData(URL)

    if (products.status === "error") {
        const info = document.createElement("h2")
        info.textContent = "Error fetching products"
        document.body.append(info)
        return
    }

    if (products.data.length === 0) {
        const info = document.createElement("h2")
        info.textContent = "No product found"
        document.body.append(info)
        return
    }

    products.data.forEach((product)=>{
        const productContainer = document.createElement("div")
        const titleContainer = document.createElement("h3")
        const contentContainer = document.createElement("p")
        const imageContainer = document.createElement("img")

        titleContainer.textContent = product.title
        contentContainer.textContent = product.content
        imageContainer.src = product.image
        productContainer.append(imageContainer, titleContainer, contentContainer)
        document.body.append(productContainer)
    })
}


main()

const titleInput = document.getElementById("title")
const contentInput = document.getElementById("content")
const imageInput = document.getElementById("image")
const submitButton = document.getElementById("submit")

submitButton.addEventListener("click", async ()=>{
    const titleValue = titleInput.value
    const contentValue = contentInput.value
    const imageValue = imageInput.files[0]

    const res = await fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify([{ image: imageValue, title: titleValue, content: contentValue }])
    })
    const data = await res.json()
    console.log(data)

    window.location.reload()
})