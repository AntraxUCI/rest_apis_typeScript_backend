import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";
 

const options: swaggerJSDoc.Options = {
    swaggerDefinition: {
        openapi: "3.0.0",
        tags:[
            {
                name: 'Products',
                description: 'API operations related to products'
            }
        ],
        info:{
            title: 'REST API Node.js / Express / TypeScript',
            version:"1.0.0",
            description: "API Docs for Products"
        }
    },
    apis: ['./src/router.ts']
        
     
}
const swaggerSpec = swaggerJSDoc(options)


const swaggerUiOptions: SwaggerUiOptions = {
    
customCss: `
    .swagger-ui .topbar .topbar-wrapper .link {
        display: flex !important;
        width: 230px !important;
        height: 80px !important;
        background-image: url('https://i.postimg.cc/Ls6xsr2J/Neon-JC-Software-Developer-Logo.png') !important;
        background-size: contain !important;
        background-repeat: no-repeat !important;
        background-position: center !important;
    }

    .swagger-ui .topbar .topbar-wrapper .link img,
    .swagger-ui .topbar .topbar-wrapper .link span,
    .swagger-ui .topbar .topbar-wrapper .link svg {
        display: none !important;
    }

    .swagger-ui .topbar .topbar-wrapper {
        display: flex !important;
        align-items: center !important;
    }
    .swagger-ui .topbar{
      background-color: #2b3b45;
    }    
`,
   customSiteTitle: "Documentacion REST API Express / TypeScript"
}

export default swaggerSpec

export{
    swaggerUiOptions
}