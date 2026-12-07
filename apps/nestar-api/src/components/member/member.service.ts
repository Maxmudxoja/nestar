import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Member } from '../../libs/dto/member/member';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input';
import { MemberStatus } from '../../libs/enums/member.enum';
import { Message } from '../../libs/enums/common.enum';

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
			console.error('Error in signup service :', err instanceof Error ? err.message : err);
			throw new BadRequestException(Message.USED_MEMBER_NICK_OR_PHONE);
		}
	}

	public async login(input: LoginInput): Promise<Member> {
		const { memberNick, memberPassword } = input;

		const response: Member | null = await this.memberModel
			.findOne({ memberNick: memberNick })
			.select('+memberPassword')
			.exec();

		if (!response || response.memberStatus === MemberStatus.DELETE) {
			throw new InternalServerErrorException(Message.NO_MEMBER_NICK);
		} else if (response.memberStatus === MemberStatus.BLOCK) {
			throw new InternalServerErrorException(Message.MEMBER_BLOCKED);
		}

		// TODO: compare the provided password with the hashed password in the database
		const isMatch = memberPassword === response.memberPassword;
		if (!isMatch) {
			throw new InternalServerErrorException(Message.INVALID_PASSWORD);
		}

		return response;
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
