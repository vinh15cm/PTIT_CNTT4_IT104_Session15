import React, { Component } from 'react'

export default class Clock extends Component<{}, {time: Date}> {
    interval ?: number;
    constructor(props:{}) {
        super(props);
        this.state = {
            time: new Date()
        }
    }
    componentDidMount(): void {
        this.interval = setInterval(() => {
            this.setState({
                time: new Date()
            });
        }, 1000)
    }
    componentWillUnmount(): void {
        clearInterval(this.interval)
    }
  render() {
    return (
      <div>
        <h3>Thời gian hiện tại: {this.state.time.toLocaleTimeString()}</h3>
      </div>
    )
  }
}