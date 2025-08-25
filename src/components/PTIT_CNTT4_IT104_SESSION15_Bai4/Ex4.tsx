import React, { Component } from 'react'
type StateType={
    progress:number
}
export default class Ex4 extends Component<{},StateType> {
    constructor(props:{}){
    super(props)
    this.state={
        progress:0
    } 
}
handleChange =(event:React.ChangeEvent<HTMLInputElement>)=>{
    this.setState({progress:Number(event.target.value)})
}
handleSubmit = (event:React.FormEvent<HTMLFormElement>)=>{
    event.preventDefault()
    console.log("Tien do hoan thanh:",this.state.progress);
    
}
    render() {
    return (
      <div><h1>Ex4</h1>
       <h3>Tien do hoan thanh:{this.state.progress } %</h3>
       <form onSubmit="this.handleSubmit">
        <input type="range" 
        min="0"
        max="100"
        value={this.state.progress}
        onChange={this.handleChange} 
    />
    <button type='submit'>Submit</button>
       </form>
      </div>
    )
  }
}
