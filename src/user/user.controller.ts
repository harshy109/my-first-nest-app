import { Controller, Get, Param, NotFoundException, Post , Body, ParseIntPipe, ValidationPipe, UseGuards} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/user.dto';
import { FirewallGuard } from '../firewall/firewall.guard';

@Controller('user')
export class UserController {

    constructor(private readonly userService : UserService){};

    @Get()
    getAllUsers(){
        // const userService = new UserService();
        return this.userService.getAllUsers();
    }

    @Get(':id')
    getUser(@Param('id', ParseIntPipe) id:number){
        try {
            // return this.userService.getUser(+id);
            return this.userService.getUser(id); //used pipe to transform data
        } catch (error) {
            if (error instanceof Error) {
                throw new NotFoundException(error.message);
            }
            throw new NotFoundException();
        }
    }

    @Post()
    @UseGuards(FirewallGuard)
    addUser(@Body(new ValidationPipe({transform:true})) user: UserDto){
        return this.userService.addUser(user);
    }

}

/*
get /user
get /user/:id
post /user
*/
