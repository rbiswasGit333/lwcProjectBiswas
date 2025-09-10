import { LightningElement } from 'lwc';
import WEATHER_ICON from '@salesforce/resourceUrl/weatherLogo'
import getWeatherDetails from '@salesforce/apex/weatherAppIntegration.getWeatherDetails'

export default class WeatherApp extends LightningElement {
    clearIcon = WEATHER_ICON + '/weatherAppIcons/clear.svg'
    cloudIcon = WEATHER_ICON + '/weatherAppIcons/cloud.svg'
    dropletIcon = WEATHER_ICON + '/weatherAppIcons/droplet.svg'
    hazeIcon = WEATHER_ICON + '/weatherAppIcons/haze.svg'
    mapIcon = WEATHER_ICON + '/weatherAppIcons/map.svg'
    rainIcon = WEATHER_ICON + '/weatherAppIcons/rain.svg'
    snowIcon = WEATHER_ICON + '/weatherAppIcons/snow.svg'
    stormIcon = WEATHER_ICON + '/weatherAppIcons/storm.svg'
    thermometerIcon = WEATHER_ICON + '/weatherAppIcons/thermometer.svg'
    arrowBackIcon = WEATHER_ICON + '/weatherAppIcons/arrow-back.svg'

    cityName = '';
    iserror =false;
    loadingtext = '';
    icon;
    response =null;

get class1(){
    return this.iserror ? 'errormasg':'loading' ;
}


    handleonchange(event) {
        this.cityName = event.target.value;
        console.log(this.cityName);
    }



    getWeatherInfo(event) {
        event.preventDefault();
        if (this.cityName == '') {
            this.iserror=true;
            this.loadingtext = 'Please enter a city name';
            return;
        }

        this.iserror = false;
        this.loadingtext = 'Fetching weather details..........';
        getWeatherDetails({ cityName1: this.cityName }).then(result => {
            console.log(JSON.parse(result).cod);
            this.getResponse(JSON.parse(result));
        }).catch((error) => {
            console.error(error)
            this.iserror=true;
            this.response = null
            this.loadingtext = "Something went wrong"
        })
    }




    getResponse(info) {

        if (info.cod == 404) {
            this.iserror=true;
            this.loadingtext = `${this.cityName} isn't a valid city name`;
        }
        else if (info.cod === 200) {
            this.iserror=false;
            this.loadingtext='';
            console.log(info.main);
            const { id, main, description } = info.weather[0];
            const { temp, feels_like, humidity } = info.main;
            const countrycode = info.sys.country;
            const countryname = info.name;
            if (id >= 200 && id <= 232) {
                this.icon = this.stormIcon;
            } else if (id >= 701 && id <= 781) {
                this.icon = this.hazeIcon;
            } else if ((id >= 500 && id <= 531) || (id <= 300 && id >= 321)) {
                this.icon = this.rainIcon;
            } else if (id >= 600 && id <= 622) {
                this.icon = this.snowIcon;
            } else if (id >= 801 && id <= 804) {
                this.icon = this.cloudIcon;
            } else if (id === 800) {
                this.icon = this.clearIcon;
            }


            this.response = {
                countryname: countryname,
                countrycode: countrycode,
                temp: temp,
                feels_like: feels_like,
                humidity: humidity,
                description: description,
            }
            console.log(id, this.response.feels_like, this.response.countrycode, this.response.countryname, this.response.humidity, this.response.temp, this.response.description);

        }
    }

handleback(){
    this.response=null;
    this.cityName='';
    this.iserror=false;
    this.loadingtext='';
}


}