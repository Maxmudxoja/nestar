import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Member } from '../../libs/dto/member/member';
import { MemberInput } from '../../libs/dto/member/member.input';

@Injectable()
export class MemberService {
	constructor(@InjectModel('Member') private readonly memberModel: Model<Member>) {}

	public async signup(input: MemberInput): Promise<Member> {
		//TODO: Hash the password before saving to the database
		try {
			const result = await this.memberModel.create(input);
			// TODO: Authentication via Token
			return result;
		} catch (err) {
			console.error('Error in signup service :', err);
			throw new BadRequestException(err);
		}
	}

	public async login(): Promise<string> {
		console.log('Service: login');
		return 'Login executed successfully';
	}

	public async updateMember(): Promise<string> {
		console.log('Service: updateMember');
		return 'Update Member executed successfully';
	}

	public async getMember(): Promise<string> {
		console.log('Service: getMember');
		return 'Get Member executed successfully';
	}
}
