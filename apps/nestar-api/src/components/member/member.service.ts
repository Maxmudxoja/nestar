import { Injectable } from '@nestjs/common';

@Injectable()
export class MemberService {
	public async signup(): Promise<string> {
		console.log('Service: signup');
		return 'Signup executed successfully';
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
