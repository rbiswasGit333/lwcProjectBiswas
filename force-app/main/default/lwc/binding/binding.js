import { LightningElement } from 'lwc';

export default class Binding extends LightningElement {
    default23;
      changeevent(event){
        this.default23 = event.target.value;
    }
    val1=100;
    _fun1=this.val1*1.4;
    get fun1(){
        return this._fun1;
    }
    set fun1(event1){
        this._fun1= (event1 < 100 ? event1 : 5430) ;
    }
    fun2(event2){
        this.fun1=event2.target.value;
    }
}