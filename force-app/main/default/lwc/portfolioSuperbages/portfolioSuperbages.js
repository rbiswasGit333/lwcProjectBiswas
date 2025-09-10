import { LightningElement } from 'lwc';
import PORTFOLIO from '@salesforce/resourceUrl/PORTFOLIO';
export default class PortfolioSuperbages extends LightningElement {

    badgeicon = PORTFOLIO + '/PortfolioAssets/badge.png';
    langicon=PORTFOLIO + '/PortfolioAssets/language.png';
}