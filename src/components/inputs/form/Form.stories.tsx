import { Form } from '.';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/buttons/button';
import { Checkbox } from '@/components/inputs/checkbox';
import { CheckboxGroup } from '@/components/inputs/checkbox/CheckboxGroup.ui';
import { Radio } from '@/components/inputs/radio';
import { RadioGroup } from '@/components/inputs/radio/RadioGroup.ui';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { Textarea } from '@/components/inputs/textarea';
import { TextField } from '@/components/inputs/textField';

import { FormActions } from './FormActions.ui';
import { FormAsterisk } from './FormAsterisk.ui';
import { FormDescription } from './FormDescription.ui';
import { FormField } from './FormField.ui';
import { FormItem } from './FormItem.ui';
import { FormLabel } from './FormLabel.ui';
import { FormMessage } from './FormMessage.ui';

import type { Meta, StoryObj } from '@storybook/react';
import type { SubmitErrorHandler, SubmitHandler } from 'react-hook-form';

const meta = {
  title: 'Inputs/Form',
  component: Form,
  argTypes: {},
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof Button>;

const schema = z
  .object({
    email: z.string().email('올바른 이메일을 입력해주세요'),
    password: z.string().min(8, '비밀번호는 8자 이상이어야 합니다'),
    passwordConfirm: z.string(),
    name: z.string().min(2, '이름은 2자 이상이어야 합니다'),
    gender: z.string().min(1, '성별을 선택해주세요'),
    interests: z.array(z.string()).min(1, '관심사를 1개 이상 선택해주세요'),
    role: z.string().min(1, '역할을 선택해주세요'),
    bio: z
      .string()
      .min(10, '자기소개는 10자 이상 입력해주세요')
      .max(200, '자기소개는 200자 이하로 입력해주세요'),
  })
  .refine(data => data.password === data.passwordConfirm, {
    message: '비밀번호가 일치하지 않습니다',
    path: ['passwordConfirm'],
  });

export const Default = {
  parameters: {
    layout: 'padded',
  },
  render: () => {
    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm<Schema>({
      resolver: zodResolver(schema),
      defaultValues: {
        email: '',
        password: '',
        passwordConfirm: '',
        name: '',
        gender: '',
        interests: [],
        role: '',
        bio: '',
      },
    });

    const onValid: SubmitHandler<Schema> = data => {
      console.log('valid', data);
    };

    const onInvalid: SubmitErrorHandler<Schema> = errors => {
      console.log('invalid', errors);
    };

    return (
      <Form
        onSubmit={event => {
          event.preventDefault();
          void handleSubmit(onValid, onInvalid)(event);
        }}
      >
        <h2 className="hide">회원가입</h2>
        <FormItem>
          <FormLabel htmlFor="email">
            이메일
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <TextField
              block
              id="email"
              type="email"
              placeholder="이메일을 입력해주세요"
              invalid={!!errors.email}
              {...register('email')}
            />
          </FormField>
          {errors.email && <FormMessage>{errors.email.message}</FormMessage>}
        </FormItem>

        <FormItem>
          <FormLabel htmlFor="password">
            비밀번호
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <TextField
              block
              id="password"
              type="password"
              placeholder="비밀번호를 입력해주세요"
              invalid={!!errors.password}
              {...register('password')}
            />
          </FormField>
          <FormDescription>8자 이상의 안전한 비밀번호</FormDescription>
          {errors.password && (
            <FormMessage>{errors.password.message}</FormMessage>
          )}
        </FormItem>

        <FormItem>
          <FormLabel htmlFor="passwordConfirm">
            비밀번호 확인
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <TextField
              block
              id="passwordConfirm"
              type="password"
              placeholder="비밀번호를 입력해주세요"
              invalid={!!errors.passwordConfirm}
              {...register('passwordConfirm')}
            />
          </FormField>
          {errors.passwordConfirm && (
            <FormMessage>{errors.passwordConfirm.message}</FormMessage>
          )}
        </FormItem>

        <FormItem>
          <FormLabel htmlFor="name">
            이름
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <TextField
              block
              id="name"
              placeholder="이름을 입력해주세요"
              invalid={!!errors.name}
              {...register('name')}
            />
          </FormField>
          {errors.name && <FormMessage>{errors.name.message}</FormMessage>}
        </FormItem>

        <FormItem>
          <FormLabel htmlFor="gender">
            성별
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <RadioGroup invalid={!!errors.gender}>
              <Radio value="male" {...register('gender')}>
                남성
              </Radio>
              <Radio value="female" {...register('gender')}>
                여성
              </Radio>
            </RadioGroup>
          </FormField>
          {errors.gender && <FormMessage>{errors.gender.message}</FormMessage>}
        </FormItem>

        <FormItem>
          <FormLabel htmlFor="interests">
            관심사
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <CheckboxGroup invalid={!!errors.interests}>
              <Checkbox value="sports" {...register('interests')}>
                스포츠
              </Checkbox>
              <Checkbox value="music" {...register('interests')}>
                음악
              </Checkbox>
              <Checkbox value="reading" {...register('interests')}>
                독서
              </Checkbox>
            </CheckboxGroup>
          </FormField>
          <FormDescription>복수 선택이 가능</FormDescription>
          {errors.interests && (
            <FormMessage>{errors.interests.message}</FormMessage>
          )}
        </FormItem>

        <FormItem>
          <FormLabel htmlFor="role">
            역할
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <Select
              block
              invalid={!!errors.role}
              placeholder="역할을 선택해주세요"
              {...register('role')}
            >
              <SelectOption value="user">일반 사용자</SelectOption>
              <SelectOption value="admin">관리자</SelectOption>
            </Select>
          </FormField>
          <FormDescription>서비스에서 사용할 권한</FormDescription>
          {errors.role && <FormMessage>{errors.role.message}</FormMessage>}
        </FormItem>

        <FormItem>
          <FormLabel htmlFor="bio">
            자기소개
            <FormAsterisk />
          </FormLabel>
          <FormField>
            <Textarea
              block
              id="bio"
              placeholder="자기소개를 입력해주세요"
              invalid={!!errors.bio}
              {...register('bio')}
            />
          </FormField>
          <FormDescription>
            10자 이상 200자 이하로 자유롭게 작성해주세요
          </FormDescription>
          {errors.bio && <FormMessage>{errors.bio.message}</FormMessage>}
        </FormItem>

        <FormActions>
          <Button type="submit">가입하기</Button>
        </FormActions>
      </Form>
    );
  },
} satisfies Story;

type Schema = z.infer<typeof schema>;
