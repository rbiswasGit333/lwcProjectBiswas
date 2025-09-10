import { LightningElement } from 'lwc';

export default class ConditionalRendering extends LightningElement {
    condition1 = false;
    condition2 = false;
    condition3 = false;
    condition4 = false;
    condition5 = false;
    condition6 = false;
    button1() {
        this.condition1 = true;
        this.condition2 = false;
        this.condition3 = false;
        this.condition4 = false;
        this.condition5 = false;
        this.condition6 = false;
    }
    button2() {
        this.condition1 = false;
        this.condition2 = true;
        this.condition3 = false;
        this.condition4 = false;
        this.condition5 = false;
        this.condition6 = falsfalse
    }
    button3() {
        this.condition1 = false;
        this.condition2 = false;
        this.condition3 = true;
        this.condition4 = false;
        this.condition5 = false;
        this.condition6 = false;
    }
    button4() {
        this.condition1 = false;
        this.condition2 = false;
        this.condition3 = false;
        this.condition4 = true;
        this.condition5 = false;
        this.condition6 = false;
    }
    button5() {
        this.condition1 = false;
        this.condition2 = false;
        this.condition3 = false;
        this.condition4 = false;
        this.condition5 = true;
        this.condition6 = false;
    }
    button6() {
        this.condition1 = false;
        this.condition2 = false;
        this.condition3 = false;
        this.condition4 = false;
        this.condition5 = false;
        this.condition6 = true;
    }
    button7() {

    }
}