const helmet = require('helmet');
const cors = require('cors');

const corsOptions = {
    // origin allows us to set where we'll permit requests from
    origin: '*',
    // controlling what types of HTTP requests we'll permit
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    // allow credentials
    credentials: true,
};

const securityMiddlewares = (app) => {
    app.use(helmet({
        contentSecurityPolicy: {
            useDefaults: true,
            directives: {
                // allow scripts from website itself
                'default-src': ["'self'"],
                // prevent website from being embedded on another website
                'frame-ancestors': ["'none'"],
            }
        },
        featurePolicy: {
            features: {
                // blocck access to any location API's
                geolocation: ["'none'"],
                microphone: ["'none'"],
            }
        },
        hidePoweredBy: true,
        frameguard: {
            action: 'deny'
        },
        ieNoOpen: true,
    }));

    app.use(cors(corsOptions));
};

module.exports = {securityMiddlewares}