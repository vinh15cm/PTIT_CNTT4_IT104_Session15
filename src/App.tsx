import React, { Component } from 'react'

import ColorForm from './components/PTIT_CNTT4_IT104_SESSION15_Bai2/Ex2'
import Ex1 from './components/PTIT_CNTT4_IT104_SESSION15_Bai1/Ex1'
import BirthdayForm from './components/PTIT_CNTT4_IT104_SESSION15_Bai3/Ex3'
import Ex4 from './components/PTIT_CNTT4_IT104_SESSION15_Bai4/Ex4'
import StudentTable from './components/PTIT_CNTT4_IT104_SESSION15_Bai5/StudentTable'
import ListPost from './components/PTIT_CNTT4_IT104_SESSION15_Bai6/ListPost'
import Clock from './components/PTIT_CNTT4_IT104_SESSION15_Bai7/Clock'
import Counter from './components/PTIT_CNTT4_IT104_SESSION15_Bai8/Counter'

export default class App extends Component {
  render() {
    return (
      <div>
        <Ex1></Ex1>
        <ColorForm></ColorForm>
        <BirthdayForm></BirthdayForm>
        <Ex4></Ex4>
        <StudentTable></StudentTable>
        <ListPost></ListPost>
        <Clock></Clock>
        <Counter></Counter>
      </div>
    )
  }
}
