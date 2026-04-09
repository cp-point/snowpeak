'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { ConfirmDialog } from '@/features/mypage/confirmDialog';
import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
import { MypageContentHeaderRight } from '@/features/mypage/mypageContentHeader/MypageContentHeaderRight.ui';
import {
  OnlineTableListCell,
  OnlineTableListTitle,
} from '@/features/mypage/onlineTableList';
import { Button } from '@/components/buttons/button';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';
import { Form } from '@/components/inputs/form';
import { FormActions } from '@/components/inputs/form/FormActions.ui';
import { FormAsterisk } from '@/components/inputs/form/FormAsterisk.ui';
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { FormMessage } from '@/components/inputs/form/FormMessage.ui';
import { Textarea } from '@/components/inputs/textarea';
import { TextField } from '@/components/inputs/textField';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';

import styles from './PickupMethod.module.scss';

import type { SubmitErrorHandler, SubmitHandler } from 'react-hook-form';

const schema = z.object({
  name: z.string().min(1, '받는 분을 입력해 주세요.'),
  phone: z.string().min(1, '연락처를 입력해 주세요.'),
  address: z.string().min(1, '주소를 입력해 주세요.'),
  message: z
    .string()
    .max(50, '배송 메시지는 최대 50자까지 입력할 수 있어요.')
    .optional(),
});

type Schema = z.infer<typeof schema>;

export const PickupMethod = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Schema>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      phone: '',
      address: '',
      message: '',
    },
  });

  const onSubmit: React.FormEventHandler<HTMLFormElement> = e => {
    void handleSubmit(onValid, onInvalid)(e);
  };

  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showDeliveryDialog, setShowDeliveryDialog] = useState(false);
  const onValid: SubmitHandler<Schema> = data => {
    console.log('valid', data);
    setShowDeliveryDialog(false);
    setShowConfirmDialog(true);
  };

  const onInvalid: SubmitErrorHandler<Schema> = errors => {
    console.log('invalid', errors);
  };

  const handleCancel = () => {
    setShowConfirmDialog(false);
  };

  const handleConfirm = () => {
    setShowConfirmDialog(false);
    setShowDeliveryDialog(false);
  };

  return (
    <>
      <MypageContentHeader className={styles['content-header']}>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>
            상품 회수 방법
          </MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
        <MypageContentHeaderRight>
          <Dialog
            open={showDeliveryDialog}
            onOpenChange={setShowDeliveryDialog}
          >
            <DialogTrigger asChild>
              <Button size="xsmall">배송지 변경</Button>
            </DialogTrigger>
            <DialogContent maxWidth="50rem">
              <DialogTitle>배송지 변경</DialogTitle>
              <DialogBox className={styles['dialog-box']}>
                <h2 className="hide">배송지 수정</h2>
                <Form onSubmit={onSubmit}>
                  <FormItem>
                    <FormLabel htmlFor="name">
                      받는 분
                      <FormAsterisk />
                    </FormLabel>
                    <FormField>
                      <TextField
                        id="name"
                        placeholder="홍설희"
                        block
                        size="large"
                        invalid={!!errors.name}
                        {...register('name')}
                      />
                    </FormField>
                    {errors.name && (
                      <FormMessage>{errors.name.message}</FormMessage>
                    )}
                  </FormItem>
                  <FormItem>
                    <FormLabel htmlFor="name">
                      연락처
                      <FormAsterisk />
                    </FormLabel>
                    <FormField>
                      <TextField
                        id="name"
                        placeholder="010-1234-5678"
                        block
                        size="large"
                        invalid={!!errors.phone}
                        {...register('phone')}
                      />
                    </FormField>
                    {errors.phone && (
                      <FormMessage>{errors.phone.message}</FormMessage>
                    )}
                  </FormItem>
                  <FormItem>
                    <FormLabel htmlFor="postcode">
                      주소
                      <FormAsterisk />
                    </FormLabel>
                    <div className={styles['address-fields']}>
                      <FormField className={styles['button-field']}>
                        <TextField
                          id="postcode"
                          type="number"
                          placeholder="우편번호"
                          block
                          disabled
                          size="large"
                        />
                        <Button size="large" variant="outline">
                          검색
                        </Button>
                      </FormField>
                      <FormField>
                        <TextField
                          id="address"
                          placeholder="주소"
                          block
                          disabled
                          size="large"
                        />
                      </FormField>
                      <FormField>
                        <TextField
                          id="detailAddress"
                          placeholder="상세주소를 입력해 주세요."
                          block
                          size="large"
                          invalid={!!errors.address}
                          {...register('phone')}
                        />
                      </FormField>
                      {errors.address && (
                        <FormMessage>{errors.address.message}</FormMessage>
                      )}
                    </div>
                  </FormItem>
                  <FormItem>
                    <FormLabel htmlFor="bio">배송 메세지</FormLabel>
                    <FormField>
                      <Textarea
                        block
                        id="bio"
                        placeholder="배송 메세지를 입력해 주세요."
                      />
                    </FormField>
                  </FormItem>

                  <FormActions className={styles['form-actions']}>
                    <Button
                      type="button"
                      size="large"
                      color="gray"
                      block
                      onClick={() => {
                        setShowDeliveryDialog(false);
                      }}
                    >
                      취소
                    </Button>
                    <Button type="submit" size="large" block disabled>
                      변경
                    </Button>
                  </FormActions>
                </Form>
              </DialogBox>
            </DialogContent>
          </Dialog>
        </MypageContentHeaderRight>
      </MypageContentHeader>
      <TableList
        columns="10rem 10rem 20rem 30rem auto"
        className={styles['table-list']}
      >
        <TableListHeader>
          <TableListRow>
            <TableListCell>구분</TableListCell>
            <TableListCell>이름</TableListCell>
            <TableListCell>연락처</TableListCell>
            <TableListCell>주소</TableListCell>
            <TableListCell>배송 메세지</TableListCell>
          </TableListRow>
        </TableListHeader>
        <TableListBody>
          <TableListRow className={styles.padding}>
            <OnlineTableListTitle>회수지</OnlineTableListTitle>
            <OnlineTableListCell>홍성희</OnlineTableListCell>
            <OnlineTableListCell>010-1234-5678</OnlineTableListCell>
            <OnlineTableListCell>
              서울 서초구 방배천로 118 1층
            </OnlineTableListCell>
            <OnlineTableListCell>-</OnlineTableListCell>
          </TableListRow>
          <TableListRow className={styles.padding}>
            <OnlineTableListTitle>배송지</OnlineTableListTitle>
            <OnlineTableListCell>홍성희</OnlineTableListCell>
            <OnlineTableListCell>010-1234-5678</OnlineTableListCell>
            <OnlineTableListCell>
              서울 서초구 방배천로 118 1층
            </OnlineTableListCell>
            <OnlineTableListCell>
              부재 시 경비실에 맡겨주세요
            </OnlineTableListCell>
          </TableListRow>
        </TableListBody>
      </TableList>
      {showConfirmDialog && (
        <ConfirmDialog
          open={showConfirmDialog}
          onOpenChange={setShowConfirmDialog}
          description="배송지 변경 하시겠습니까?"
          onCancel={handleCancel}
          onConfirm={handleConfirm}
          cancelLabel="취소"
          confirmLabel="확인"
        />
      )}
    </>
  );
};
