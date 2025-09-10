import { api, LightningElement } from 'lwc';
import PORTFOLIO from '@salesforce/resourceUrl/PORTFOLIO';
import PRO_PIC from '@salesforce/resourceUrl/myPic';
export default class PortfolioBanner extends LightningElement {

    LINKEDIN = PORTFOLIO + '/PortfolioAssets/Social/linkedin.svg';
    TRAILHEAD = PORTFOLIO + '/PortfolioAssets/Social/trailhead1.svg';
    GITHUB = PORTFOLIO + '/PortfolioAssets/Social/github.svg';
    YOUTUBE = PORTFOLIO + '/PortfolioAssets/Social/youtube.svg';
    TEITTER = PORTFOLIO + '/PortfolioAssets/Social/twitter.svg';
    BLOGGER = PORTFOLIO + '/PortfolioAssets/Social/blogger.svg';
    pro_pic=PRO_PIC;
    @api youtubeUrl;
    @api gitHubUrl;
    @api twitterUrl;
    @api  trailheadUrl;
    @api  linkedinUrl;
    @api  bloggerUrl;

    trailheadUrl1(){
        window.open(this.trailheadUrl, "_blank");
    }
}
