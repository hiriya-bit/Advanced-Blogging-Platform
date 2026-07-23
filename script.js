let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
let editIndex = -1;

function addBlog() {
    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;
    let category = document.getElementById("category").value;
    let image = document.getElementById("image").value;
    let content = document.getElementById("content").value;

    if (!title || !author || !category || !image || !content) {
        alert("Please fill all fields!");
        return;
    }

    let blog = {
        title,
        author,
        category,
        image,
        content
    };

    if (editIndex === -1) {
        blogs.push(blog);
    } else {
        blogs[editIndex] = blog;
        editIndex = -1;
    }

    localStorage.setItem("blogs", JSON.stringify(blogs));

    alert("Blog Published Successfully!");

    window.location.href = "blog.html";
}


function displayBlogs() {

    let container = document.getElementById("blogContainer");

    if (!container) return;

    container.innerHTML = "";

    blogs.forEach((blog, index) => {

        container.innerHTML += `
        <div class="blog-card">

            <img src="${blog.image}" alt="">

            <div class="blog-content">

            <h3>${blog.title}</h3>

            <p><b>Author:</b> ${blog.author}</p>

            <p><b>Category:</b> ${blog.category}</p>

            <p>${blog.content.substring(0,120)}...</p>

            <button class="edit-btn" onclick="editBlog(${index})">Edit</button>

            <button class="delete-btn" onclick="deleteBlog(${index})">Delete</button>

            </div>

        </div>
        `;

    });

}

displayBlogs();


function deleteBlog(index){

    if(confirm("Delete this Blog?")){

        blogs.splice(index,1);

        localStorage.setItem("blogs",JSON.stringify(blogs));

        displayBlogs();

    }

}


function editBlog(index){

localStorage.setItem("editBlog",index);

window.location.href="create.html";

}


function searchBlog(){

let input=document.getElementById("search").value.toLowerCase();

let cards=document.querySelectorAll(".blog-card");

cards.forEach(card=>{

let title=card.querySelector("h3").innerText.toLowerCase();

card.style.display=title.includes(input)?"block":"none";

});

}