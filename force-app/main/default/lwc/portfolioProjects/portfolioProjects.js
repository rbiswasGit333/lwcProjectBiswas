import { LightningElement } from 'lwc';
import PORTFOLIO from '@salesforce/resourceUrl/PORTFOLIO';
import BMI from '@salesforce/resourceUrl/bmi';
export default class PortfolioProjects extends LightningElement {
    Alarmclock=PORTFOLIO + '/PortfolioAssets/Projects/AlarmClock.png';
    BmiCalculator=BMI;
    CurrencyCalculator=PORTFOLIO + '/PortfolioAssets/Projects/CurrencyCalculator.png';
    NoteTakinApp=PORTFOLIO + '/PortfolioAssets/Projects/NoteTakingApp.png';
    Survey=PORTFOLIO + '/PortfolioAssets/Projects/Survey.png';
    WeatherApp=PORTFOLIO + '/PortfolioAssets/Projects/WeatherApp.png';

    Surveylink ='https://rbiswas-dev-ed.trailblaze.my.site.com/survey/survey/runtimeApp.app?invitationId=0KiJ4000000bldP&surveyName=employee_survey&UUID=7a64cb1e-d2fb-4910-a64a-ed50ea23e5bb';
    
}
