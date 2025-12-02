import React, { Component } from 'react'
import axios from 'axios';

export default class Ax extends Component {
  constructor(props) {
    super(props);
    this.state = {
      
       id: "",
       post:{},
      
    };
  }
  change=(e)=>{
    this. setState ({id: e.target.value})
  };
  componentDidUpdate(prevProps, prevState){
    if(prevState.id!==this.state.id && this.state.   id!==""){

    
       axios.get(`https://jsonplaceholder.typicode.com/posts/${this.state.id}`)
    .then((response)=>
      this.setState({post:response.data}))
  
  
  }
  }
  
  
  render() {
 
    return (
      <div>
        list of data
        <br/>
        <input type="number" placeholder="enter ID" value={this.state.id}
         onChange={this.change}></input>
       
        
          <h3>
            
          Id: {this.state.post.id}<br/>
           Title: {this.state.post.title}
  
            </h3>
        
       
      </div>
    )
  }
}
