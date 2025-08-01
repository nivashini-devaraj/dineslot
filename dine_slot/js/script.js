//Signin Modal
 function openModal() {
    document.getElementById('myModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('myModal').style.display = 'none';
}
//confirmation modal

 function openOrderModal() {
    document.getElementById('orderModal').style.display = 'flex';
}

function closeorderModal() {
    document.getElementById('orderModal').style.display = 'none';
}

// Basic js for displaying diiferent tabs onclick
  let tabs = document.querySelectorAll('.tabs');        
        let alltabcontent = document.querySelectorAll('.tabcontent');
       

        tabs.forEach(tab => { 
            tab.addEventListener('click',()=>{
                alltabcontent.forEach(content=>{
                    content.style.display ='none';
                })

                let contentId = tab.id + 'content';
                document.getElementById(contentId).style.display = 'block';
            });
            
        });

//to display message sent button

 function messagesent(){
            document.getElementById('msg_sentbtn').style.display='block';
            setTimeout(()=>{
                document.getElementById('msg_sentbtn').style.display='none';
            },2000)
        }