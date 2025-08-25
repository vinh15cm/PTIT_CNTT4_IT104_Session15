import React, { Component } from 'react'
class ColorForm extends Component{
    constructor(props){
        super(props)
        this.state={
            color:'#000000'// mau mac dinh
        }
    }
handleChange=(e)=>{
    this.setState({color:e.target.value})
}
handleSubmit=(e)=>{
    e.preventDefault()
    console.log("Ma mau:",this.state.color);   
}
render() {
    return (
      <div>Ex2
        <h2>Color:{this.state.color}</h2>
        <form onSubmit="this.handleSubmit">
            <h3>Form</h3>
            <label htmlFor="">Mau sac</label>
            <input
            type="color"
            value={this.state.color}
            onChange={this.handleChange}
            />
            <br />
            <button type='submit'>Submit</button>
        </form>

      </div>
    )
  }
}
export default ColorForm ;
