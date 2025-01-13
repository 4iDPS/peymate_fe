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
import Typography from '@/ui/components/Typography';

const userProfileSchema = yup.object({
  email: emailSchema.required().default(''),
  name: noSpecialCharactersTextSchema.required().default(''),
});

export default function UserProfileEdit() {
  const router = useRouter();

  const form = useForm({
    mode: 'onChange',
    resolver: yupResolver(userProfileSchema),
  });

  return (
    <div className="h-full w-full flex flex-col items-center justify-center py-4">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(() => {})}
          className="h-full w-full flex flex-col items-center justify-center gap-4"
        >
          <Slots>
            <Slots.Slot>
              <Slots.Slot.SlotContent>
                <InformationViewField heading="Internet Identity" description="1234567" />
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
          <Button onClick={() => router.history.back()} className="mt-auto mb-4" type="submit">
            <Typography tag="span" size="semibold">
              Update
            </Typography>
          </Button>
        </form>
      </Form>
    </div>
  );
}
