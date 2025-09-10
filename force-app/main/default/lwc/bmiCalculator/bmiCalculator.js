import { LightningElement } from 'lwc';

export default class BmiCalculator extends LightningElement {
   
    height = '';
    weight = '';
    bmivalue = '';
    under = '';
    healthy = '';
    over = '';
    obes = '';
    bool = true;
    bool1=false;

    handleonchange(event) {
        const { name, value } = event.target;
        if (name === 'height') {
            this.height = value;
        }
        if (name === 'weight') {
            this.weight = value;
        }
    }

    handleonclick(event) {
        this.bool=false;
        this.bool1=true;
        event.preventDefault();
        let height = Number(this.height) / 100; // convert cm to meters
        let bmi = Number(this.weight) / (height * height);

        this.bmivalue = Number(bmi.toFixed(2));

        // reset categories
        this.under = '';
        this.healthy = '';
        this.over = '';
        this.obes = '';

        if (this.bmivalue < 18.5) {
            this.under = "Underweight";
        } else if (this.bmivalue >= 18.5 && this.bmivalue < 25) {
            this.healthy = "Healthy";
        } else if (this.bmivalue >= 25 && this.bmivalue < 30) {
            this.over = "Overweight";
        } else if (this.bmivalue >= 30) {
            this.obes = "Obese";
        }

        // console.log(this.bmivalue, this.under, this.over, this.obes, this.healthy);
    }
    // handleonclick1(event) {
    //     this.bool=true;
    //     this.bool1=false;
    //     this.height=null;
    //     this.weight=null;
    //     this.under = '';
    //     this.healthy = '';
    //     this.over = '';
    //     this.obes = '';
    // }
}
