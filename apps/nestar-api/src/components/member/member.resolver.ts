import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input';
import { Member } from '../../libs/dto/member/member';

@Resolver()
export class MemberResolver {
	constructor(private readonly memberService: MemberService) {}

	@Mutation(() => Member)
	public async signup(@Args('input') input: MemberInput): Promise<Member> {
		console.log('Mutattion: signup');
		return this.memberService.signup(input);
	}

	@Mutation(() => Member)
	public async login(@Args('input') input: LoginInput): Promise<Member> {
		console.log('Mutattion: login');
		return this.memberService.login(input);
	}

	//Authenticated
	@Mutation(() => String)
	public async updateMember(): Promise<string> {
		console.log('Mutattion: updateMember');
		return this.memberService.updateMember();
	}

	@Query(() => String)
	public async getMember(): Promise<string> {
		console.log('Query: getMember');
		return this.memberService.getMember();
	}

	/**Admin */

	//Autherization: Admin
	@Mutation(() => String)
	public async getAllMembersByAdmin(): Promise<string> {
		console.log('Mutattion: getAllMembersByAdmin');
		return this.memberService.getAllMembersByAdmin();
	}

	//Autherization: Admin

	@Mutation(() => String)
	public async updateMembersByAdmin(): Promise<string> {
		console.log('Mutattion: updateMembersByAdmin');
		return this.memberService.updateMembersByAdmin();
	}
}
