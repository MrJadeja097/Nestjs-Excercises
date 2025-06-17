import { NestMiddleware, UnauthorizedException } from "@nestjs/common";

export class AuthenticateTokenMiddleware implements NestMiddleware{
    use(req: any, res: any, next: (error?: any) => void) {
        if (req.headers['authorization']) {
            next();
        } else {
            throw new UnauthorizedException();
        }
    }
}