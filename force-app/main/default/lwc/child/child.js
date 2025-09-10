import { LightningElement ,api } from 'lwc';

export default class Child extends LightningElement {
  @api  studentList={
        name:'Manish',
        age: '26',
        occupation: 'Teacher',
        qualification: 'M.sc Physics CTET,BEd'
    }
}
