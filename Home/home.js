var postsArr = [];

function renderPosts(img,name,at,){

}

async function getPosts() {
  const posts = "https// ";

  fetch(posts)
    .then((response) => {
      //busco a resposta da promise
      response.json(); //pego o json da resposta, transformado em json ?
    })
    .then((json) => {
      ((postsArr = json), console.log(postsArr)); //pego este json transformado e o manipulo
    })
    .catch((err) => {
      console.error(err);
    });
}

function sendPost() {}

function deletePost() {}

function editPost() {}

getPosts();

//identificar o que será renderizado várias vezes e modularizar via classe htmlcustomelent
