import React, { Component } from 'react'
class BirthdayForm extends Component{
    constructor(props){
        super(props)
            this.state={
                birthday:''
            }
        }
        handleChange=(e)=>{
            this.setState({birthday:e.target.value})
        }
        handleSubmit=(e)=>{
            e.preventDefault()
            console.log("Ngay sinh",this.state.birthday);
            
        }
    
    render() {
    return (
      <div><h1>Ex3</h1>
        <h3>Ngay sinh :{this.state.birthday}</h3>
        <form onSubmit="this.handleSubmit">
          <input type="date"
          value={this.state.birthday}
          onChange={this.handleChange}
          />
          <br />
          <button type='submit'>Submit</button>
        </form>
      </div>
    )
  }
}
export default BirthdayForm
