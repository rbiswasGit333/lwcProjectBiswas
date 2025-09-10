import { LightningElement ,api} from 'lwc';

export default class Child2 extends LightningElement {
@api list2={};

 list3 = [{name:'raja', age:30,occupation:'developer'},
    {name:'shivam',  age:25,occupation:'banker'},
    {name:'ganga',   age:20,occupation:'teacher'},
    {name:'R Bhaon', age:15,occupation:'writer'}]

}