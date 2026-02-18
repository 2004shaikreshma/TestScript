type LoginResponce= {
     token:string;
}

import { expect,test } from "@playwright/test";


test('API test' , async ({request}) => {
    const response =await request.post('https://reqres.in/api/login', {

        data: {
            "email": "eve.holt@reqres.in",
            "password":"cityslicka"
        }
    });
        const body: LoginResponce = await response?.json();
    await expect(body?.token).not.toBeDefined();
    
}); 

    
