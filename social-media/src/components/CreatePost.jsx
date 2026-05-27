import { useContext, useRef } from "react";
import {PostListContext} from "../store/Post-list-store";

const CreatePost = () => {
const {addPost} = useContext(PostListContext);


  const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();


const handleSubmit = (event) => {
event.preventDefault();
const userId = userIdElement.current.value;
const postTitle = postTitleElement.current.value;
const postBody = postBodyElement.current.value;
const reactions = reactionsElement.current.value;
const tags = tagsElement.current.value.split(" ")
addPost(userId,postTitle,postBody,reactions,tags);

userIdElement.current.value = "";
postTitleElement.current.value ="";
postBody = postBodyElement.current.value= "";
reactionsElement.current.value= "";
tagsElement.current.value= "";




};
    return (<form className="create-post" onSubmit={handleSubmit}>

        
   <div class="mb-3">
    <label htmlfor="userid" class="form-label">Enter Your User ID here</label>
    <input type="text"
    ref={userIdElement}
    
    className="form-control" id="userid" 
    placeholder="Your User Id"/>
    
  </div>
  <div class="mb-3">
    <label htmlfor="title" class="form-label">Post Titles</label>
    <input type="text"
    ref={postTitleElement}
    class="form-control" id="title" 
    placeholder="how are you feeling today.."/>
    
  </div>
   <div class="mb-3">
    <label htmlfor="body" class="form-label">Post Content</label>
    <textarea type="text"
    ref={postBodyElement}
    rows="4" 
    className="form-control" id="body" 
    placeholder="tell us more about it"/>
      
   <div class="mb-3">
    <label htmlfor="reactions" class="form-label">Reactions</label>
    <input type="text"
    ref={reactionsElement}
    rows="4" 
    className="form-control" id="reactions" 
    placeholder="How Many people reacted to this Post"/>
      
   <div class="mb-3">
    <label htmlfor="tags" class="form-label">Enter Your hasgtag Here</label>
    <input type="text"
    ref={tagsElement}
    rows="4" 
    className="form-control" id="tags" 
    placeholder="Please enter tags using Space"/>
    
  </div>
    
  </div>
    
  </div>
 
  <button type="submit" className="btn btn-primary">Post</button>
</form>
    )
}
export default CreatePost;