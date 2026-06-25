const cl = console.log;

const BASE_URL = 'https://for-crud-13bdf-default-rtdb.asia-southeast1.firebasedatabase.app'

const POST_URL = `${BASE_URL}/posts.json`


const postForm = document.getElementById('postForm');
const titleControl = document.getElementById('title');
const bodyControl = document.getElementById('body');
const userIdControl = document.getElementById('userId');
const postContainer = document.getElementById('postContainer');
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');
const spinner = document.getElementById('spinner');

let PostArr = [];

function snackbar(msg,icon){
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })
};

function CreatePost(arr){
    let result = ''
    arr.forEach(post => {
        result+=`
        <div class="col-md-6 mb-3" id='${post.id}'>
                    <div class="card h-100">
                        <div class="card-header">
                            <h3>${post.title}</h3>
                        </div>

                        <div class="card-body">
                            <p>${post.body}</p>
                        </div>

                        <div class="card-footer d-flex justify-content-between">
                            <button onclick='onEdit(this)' class="btn btn-primary btn-sm">Edit</button>
                            <button onclick='onDelete(this)' class="btn btn-danger btn-sm">Delete</button>
                        </div>
                    </div>
        </div> 
        `
    });
    postContainer.innerHTML = result;
}

function fetchPost(){
    spinner.classList.remove('d-none')
    fetch(POST_URL,{
        method: "GET",
        body: null,
        headers:{
            'content-text':'application/json',
            Auth: 'TOKEN LS'
        }
    })
    .then(res=>{
        if(res.ok){
            return res.json()
        }
    })
    .then(res=>{
        for (const key in res) {
           res[key].id = key;
           PostArr.unshift(res[key])
           CreatePost(PostArr)
        }
    })
    .catch(err=>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
};
fetchPost();


function onsubmitpost(eve){
    eve.preventDefault();

    let new_obj = {
        title: titleControl.value,
        body :bodyControl.value,
        userId : userIdControl.value
    }

    spinner.classList.remove('d-none')

    fetch(POST_URL,{
        method: 'POST',
        body: JSON.stringify(new_obj),
        headers:{
            'content-type': 'application/json',
            Auth: 'TOKEN LS'
        }
    })
    .then(res=>{
        if(res.ok){
            return res.json()
        }
    })
    .then(res=>{
        new_obj.id = res.name
        singlePostcraete(new_obj);
    })
    .catch(err=>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
};

function singlePostcraete(obj){
    let col = document.createElement('div')
    col.className = "col-md-6 mb-3"
    col.id = obj.id
    col.innerHTML =`
    <div class="card h-100">
                        <div class="card-header">
                            <h3>${obj.title}</h3>
                        </div>

                        <div class="card-body">
                            <p>${obj.body}</p>
                        </div>

                        <div class="card-footer d-flex justify-content-between">
                            <button onclick='onEdit(this)' class="btn btn-primary btn-sm">Edit</button>
                            <button onclick='onDelete(this)' class="btn btn-danger btn-sm">Delete</button>
                        </div>
                    </div>
    `
    postContainer.prepend(col);
}

function onEdit(eve){
    spinner.classList.remove('d-none')

    let edit_id = eve.closest('.col-md-6').id;
    localStorage.setItem('edit_id',edit_id);

    let edit_url = `${BASE_URL}/posts/${edit_id}.json`

     spinner.classList.remove('d-none')

    fetch(edit_url,{
        method: 'GEt',
        body: null,
        headers:{
            'content-type': 'application/json',
            Auth : 'TOKEN LS'
        }
    })
    .then(res=>{
        if(res.ok){
            return res.json()
        }
    })
    .then(res=>{
        titleControl.value = res.title;
        bodyControl.value = res.body;
        userIdControl.value = res.userId;

        postForm.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        })

        addBtn.classList.add('d-none');
        updateBtn.classList.remove('d-none');
    })
    .catch(error=>{
         snackbar(error,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}

function onUpdatePost(){

    let update_id = localStorage.getItem('edit_id');

    let update_url = `${BASE_URL}/posts/${update_id}.json`

    let update_obj = {
        title: titleControl.value,
        body: bodyControl.value,
        userId : userIdControl.value,
        id: update_id
    }

     spinner.classList.remove('d-none')

    fetch(update_url,{
        method : 'PATCH',
        body: JSON.stringify(update_obj),
        headers:{
            'content-type': 'application/json',
            Auth: 'TOKEN LS'
        }
    })
    .then(res=>{
        if(res.ok){
            return res.json()
        }
    })
    .then(res=>{
        let col = document.getElementById(update_id)
        col.querySelector('.card-header h3').innerHTML = res.title;
        col.querySelector('.card-body p').innerHTML = res.body;

        addBtn.classList.remove('d-none');
        updateBtn.classList.add('d-none');

        col.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        })

        snackbar(`Post of id${update_id} is updated successfully ...`,'success')

        postForm.reset();
    })
    .catch(error=>{
        snackbar(error,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}

function onDelete(eve){
    let delete_id = eve.closest('.col-md-6').id;

    let delete_url = `${BASE_URL}/posts/${delete_id}.json`

    Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    }).then((result) => {
    if (result.isConfirmed) {
        spinner.classList.remove('d-none')
    fetch(delete_url,{
        method: 'DELETE',
        body: null,
        headers:{
            'content-type': 'applicatin/json',
            Auth : 'TOKEN LS'
        }
    })
   
    .then(res=>{
        if(res.ok){
            return res.json()
        }
    })
    .then(res=>{
        eve.closest('.col-md-6').remove()
        snackbar(`Post of id${delete_id} has been deleted successfull...`,'success')
    })
    .catch(error=>{
        snackbar(error,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none');
    })
  
  }
});
}







postForm.addEventListener('submit',onsubmitpost);
updateBtn.addEventListener('click',onUpdatePost);