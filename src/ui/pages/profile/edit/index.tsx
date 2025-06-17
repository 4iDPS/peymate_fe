import React from 'react';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/ui/components/Form';
import { Button } from '@/ui/components/Button';
import { Input } from '@/ui/components/Input';
import { Slots } from '@/ui/components/Slots';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { emailSchema, noSpecialCharactersTextSchema } from '@/utils/schemas/form';
import { InformationViewField } from '@/ui/widgets/InformationViewField';
import { useRouter } from '@tanstack/react-router';
import { useGlobalStore } from '@/store';
import Typography from '@/ui/components/Typography';
import { useMutation } from '@tanstack/react-query';
import { api } from '@/api';

const userProfileSchema = yup.object({
  email: emailSchema.required().default(''),
  name: noSpecialCharactersTextSchema.required().default(''),
});

type UserProfileSchema = yup.InferType<typeof userProfileSchema>;

export default function UserProfileEdit() {
  const router = useRouter();
  const user = useGlobalStore(state => state.user);
  const setUser = useGlobalStore(state => state.userActions.setUser);

  const form = useForm({
    mode: 'onChange',
    defaultValues: {
      ...userProfileSchema.getDefault(),
      email: user?.email ?? userProfileSchema.getDefault().email,
      name: user?.name ?? userProfileSchema.getDefault().name,
    },
    resolver: yupResolver(userProfileSchema),
  });

  const userMutation = useMutation({
    mutationFn: (profile: { email: string; name: string }) => {
      return api.user.collection.updateUser({
        telegramId: user?.telegramId || '',
        principal: user?.principal || '',
        payload: profile,
      });
    },
    onError: error => {
      console.error(error);
      alert('Something went wrong');
    },
  });

  const handleSubmit = async (data: UserProfileSchema) => {
    const response = await userMutation.mutateAsync(data);
    if ('error' in response) {
      alert(response.error?.message);
    } else {
      setUser(response.content);
      alert('Update successful');
      router.history.back();
    }
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center py-4">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="h-full w-full flex flex-col items-center justify-center gap-4"
        >
          <Slots>
            <Slots.Slot>
              <Slots.Slot.SlotContent>
                <InformationViewField heading="Internet Identity" description={user?.principal} />
              </Slots.Slot.SlotContent>
            </Slots.Slot>
          </Slots>
          <Slots>
            <Slots.Slot>
              <Slots.Slot.SlotContent>
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </Slots.Slot.SlotContent>
            </Slots.Slot>
            <Slots.Slot>
              <Slots.Slot.SlotContent>
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </Slots.Slot.SlotContent>
            </Slots.Slot>
          </Slots>
          <Button className="mt-auto mb-4" type="submit">
            <Typography tag="span" size="semibold">
              Update
            </Typography>
          </Button>
        </form>
      </Form>
    </div>
  );
}
