
import {test, expect} from '@playwright/test';

import {Comment} from './types/Comments';
import {Album} from './types/Album';
import { DogImage } from './types/Dogimage';
import { CatFacts} from './types/CatFacts';
import { Advice} from './types/AdviceSlip';
import {Joke}  from './types/Jokes';
import { RandomUser } from './types/RandomUser';
import { Quote } from './types/Quote';
import { RonSwansonQuote } from './types/RonSwansonQuote';
import { Githubuser } from './types/GithubUser';
import { Launch } from './types/spacexAPI';
import { Pokemon } from './types/Pokemon';
import { Work } from './types/Work';
import { HttpBinResponse } from './types/PostAPI';
import { Weather } from './types/Weather'; 
import { ExchangeRate } from './types/ExchangeRate';
import { IPAPI } from './types/IPApi';
import { UserAPI } from './types/api.spec';
import { WeatherAPIKey } from './types/WeatherAPIKey';


test('fetch the first comment', async ({page}) => {
const response =await page.request.get('https://jsonplaceholder.typicode.com/comments/1');
const comment: Comment =await response.json();

expect(comment.postId).toBe(1);
expect(comment.id).toBe(1);
expect(comment.name).toBeDefined();
expect(comment.email).toBeDefined();
expect(comment.body).toBeDefined()
});

test('fetch the first album', async({page}) => {
const response =await page.request.get ('https://jsonplaceholder.typicode.com/albums/1');
const album: Album =await response.json();

expect(album.userId).toBe(1);
expect(album.id).toBe(1);
expect(album.title).toBeDefined();
});

test('fetch the first dog image', async({page}) => {
const response =await page.request.get ('https://dog.ceo/api/breeds/image/random');
const dogImage: DogImage =await response.json();

expect(dogImage.message).toBeDefined();
expect(dogImage.status).toBe('success');
});

test('fetch the first cat fact', async({page}) => {
const response =await page.request.get ('https://catfact.ninja/fact');
const catFact: CatFacts=await response.json();

expect(catFact.fact).toBeDefined();
expect(catFact.length).toBeGreaterThan(0);
});

test('fetch the first advice', async({page}) => {
const response =await page.request.get ('https://api.adviceslip.com/advice');
const advice: Advice=await response.json();

expect(advice.slip.id).toBeGreaterThan(0);
expect(advice.slip.advice).toBeDefined();
});

test('Jokes api', async({page}) => {
const response =await page.request.get ('https://api.chucknorris.io/jokes/random');
const joke: Joke=await response.json();

console.log(joke);
expect(joke.value).toBeDefined();
expect(joke.icon_url).toBeDefined();
expect(joke.url).toBeDefined();
expect(joke.categories).toHaveLength(0);
});

test('random user', async({page}) => {
const response =await page.request.get ('https://randomuser.me/api/');
const users =await response.json();
const user:RandomUser = users.results[0]
console.log(user);
expect(user.name.title).toBeDefined();
expect(user.name.first).toBeDefined();
expect(user.name.last).toBeDefined();
expect(user.email).toBeDefined();
expect(user.phone).toBeDefined();
expect(user.picture.large).toBeDefined();
expect(user.picture.medium).toBeDefined();
expect(user.picture.thumbnail).toBeDefined();
});

test('quote', async({page}) => {
const response =await page.request.get ('https://api.kanye.rest/');
const quote: Quote=await response.json();
expect(quote.quote).toBeDefined();
});

test("Ron Swanson Quotes", async({page}) => {
const response =await page.request.get ('https://ron-swanson-quotes.herokuapp.com/v2/quotes');
const results=await response.json();
const ronSwansonQuote:RonSwansonQuote ={ data:results};

expect(ronSwansonQuote.data[0]).toBeDefined();
expect(ronSwansonQuote.data).toHaveLength(1);

});

test("Github User", async ({ page}) => {
const response=await page.request.get('https://api.github.com/users/octocat')
const githubUser: Githubuser=await response.json();

expect(githubUser.login).toBeDefined();
expect(githubUser.id).toBeGreaterThan(0);
expect(githubUser.site_admin).toBe(false);
expect (githubUser.url).toBeDefined();
expect(githubUser.name).toBeDefined();
expect(githubUser.blog).toContain ('https://github.blog')
});

test("spacex api", async ({ page }) => {
  const response = await page.request.get(
    "https://api.spacexdata.com/v4/launches/latest"
  );
  const results: Launch = await response.json();

  expect(results.name).toBeDefined();
  expect(results.date_utc).toBeDefined();
  expect(results.success).toBe(true);
});

test("Pokemon api", async ({ page }) => {
  const response = await page.request.get(
    "https://pokeapi.co/api/v2/pokemon/ditto"
  );
  const results: Pokemon = await response.json();

  expect(results.name).toBe("ditto");
  expect(results.id).toBe(132);
  expect(results.sprites.front_default).toBeDefined();
  expect(results.sprites.front_female).toBeNull();
});

test("works api", async ({ page }) => {
  const response = await page.request.get(
    "https://openlibrary.org/works/OL45804W.json"
  );
  const results: Work = await response.json();

  expect(results.latest_revision).toBe(19);
  expect(results.revision).toBe(19);
  expect(results.location).toBeDefined();
});

test("httpbin post api", async ({ page }) => {
  const response = await page.request.post("https://httpbin.org/anything", {
    data: {
      hello: "world",
    },
  });

  const results: HttpBinResponse = await response.json();
  expect(results.json.hello).toBe("world");
  expect(results.method).toBe("POST");
  expect(results.url).toBe("https://httpbin.org/anything");
});

test("weather api", async ({ page }) => {
  const resp = await page.request.get(
    "https://api.open-meteo.com/v1/forecast?latitude=35&longitude=139&current_weather=true"
  );
  const results: Weather = await resp.json();

  expect(typeof results.current_weather.temperature).toBe("number");
  expect(results.current_weather.windspeed).toBeGreaterThan(0);
  expect(results.current_weather.winddirection).toBeGreaterThan(0);
  expect(results.current_weather.time).toBeDefined();
  expect(typeof results.current_weather.weathercode).toBe("number");
});

test("exchange rate api", async ({ page }) => {
    const resp = await page.request.get("https://api.exchangerate.host/latest")
    const results: ExchangeRate = await resp.json()

    expect(results.success).toBe(false)
    expect(results.error.code).toBe(101)
    expect(results.error.type).toBe("missing_access_key")
    expect(results.error.info).toContain('You have not supplied an API Access Key')

})
test('IP Api', async ({ page }) => {
    const resp = await page.request.get('https://ipapi.co/json')
    const results: IPAPI = await resp.json()

    expect(results.ip).toBeDefined()
    expect(results.city).toBeDefined()
    expect(results.region).toBeDefined()
    expect(results.country).toBeDefined()
    expect(results.country_name).toEqual('India')
    expect(results.country_code).toEqual('IN')

})


test('User api', async ({ page }) => {
    const resp = await page.request.get('https://jsonplaceholder.typicode.com/users/1')
    const results: UserAPI = await resp.json()

    expect(results.id).toBe(1)
    expect(results.username).toStrictEqual('Bret');
    expect(results.name).toStrictEqual('Leanne Graham');
    expect(results.email).toStrictEqual('Sincere@april.biz');
});


test("Typescript Record tpe with Users mapped by id", async ({ page }) => {
    const resp = await page.request.get('https://jsonplaceholder.typicode.com/users')
    const results: UserAPI[] = await resp.json()

    // map arry of users into a Record key value pair by id
   
    const usersById: Record<number, UserAPI> = Object.fromEntries(results.map(user => [user.id, user]))
    console.log(usersById)

    expect(usersById[1].id).toBe(1);
    expect(usersById[1].username).toStrictEqual('Bret');
    expect(usersById[1].name).toStrictEqual('Leanne Graham');
    expect(usersById[1].email).toStrictEqual('Sincere@april.biz');

//  usersById[1] ======> 1 is referrred to id


});

test("Weather api with key", async ({ page }) => {
    const resp = await page.request.get(`https://api.weatherapi.com/v1/current.json?key=${process.env.WEATHER_API_KEY}&q=Hyderabad`)
    const results: WeatherAPIKey= await resp.json()
    console.log(results);
    expect(results.location.name).toEqual("Hyderabad");
    expect(results.location.region).toEqual("Telangana");
    expect(results.location.country).toEqual("India");
    expect(results.location.lat).toBeGreaterThan(0);
    expect(results.location.lon).toBeGreaterThan(0);
    
  });



    


