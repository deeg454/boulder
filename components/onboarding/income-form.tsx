"use client";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  SubmitHandler,
  useFieldArray,
  useForm,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import * as z from "zod";

const payFrequencies = [
  "weekly",
  "biweekly",
  "semimonthly",
  "monthly",
] as const;

const incomeSourceSchema = z.object({
  employer: z.string().min(1, "Employer is required"),
  incomeAmount: z
    .number()
    .positive("Income must be greater than 0"),
  payFrequency: z.enum(payFrequencies),
});

const incomeFormSchema = z.object({
  incomeSources: z
    .array(incomeSourceSchema)
    .min(1, "Add at least one income source"),
});

type IncomeFormValues = z.infer<typeof incomeFormSchema>;
type PayFrequency = IncomeFormValues["incomeSources"][number]["payFrequency"];

const frequencyLabels: Record<PayFrequency, string> = {
  weekly: "Weekly",
  biweekly: "Biweekly",
  semimonthly: "Semimonthly",
  monthly: "Monthly",
};

const emptyIncomeSource: IncomeFormValues["incomeSources"][number] = {
  employer: "",
  incomeAmount: 0,
  payFrequency: "weekly",
};

export default function IncomeForm() {
  const router = useRouter();

  const form = useForm<IncomeFormValues>({
    resolver: zodResolver(incomeFormSchema),
    mode: "onTouched",
    defaultValues: {
      incomeSources: [emptyIncomeSource],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "incomeSources",
  });

  const onSubmit: SubmitHandler<IncomeFormValues> = (data) => {
    console.log(data);

    localStorage.setItem(
      "incomeSources",
      JSON.stringify(data.incomeSources)
    );

    router.push("/onboarding/expenses");
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className={`mx-auto flex w-full max-w-2xl flex-col gap-8 ${geistMono.className}`}
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Income</h1>

        <p className="text-muted-foreground">
          List each income source and how often you are paid.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {fields.map((field, index) => {
          const employerError =
            form.formState.errors.incomeSources?.[index]?.employer;

          const amountError =
            form.formState.errors.incomeSources?.[index]?.incomeAmount;

          const frequencyError =
            form.formState.errors.incomeSources?.[index]?.payFrequency;

          const selectedFrequency =
            form.watch(`incomeSources.${index}.payFrequency`);

          return (
            <section
              key={field.id}
              className="rounded-lg border p-5"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-semibold">
                  Income source {index + 1}
                </h2>

                {fields.length > 1 && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => remove(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>

              <FieldGroup>
                <Field>
                  <FieldLabel
                    htmlFor={`incomeSources.${index}.employer`}
                  >
                    Employer or source
                  </FieldLabel>

                  <Input
                    id={`incomeSources.${index}.employer`}
                    type="text"
                    placeholder="For example, Dell or freelance work"
                    {...form.register(
                      `incomeSources.${index}.employer`
                    )}
                  />

                  {employerError && (
                    <p className="text-sm text-destructive">
                      {employerError.message}
                    </p>
                  )}
                </Field>

                <Field>
                  <FieldLabel
                    htmlFor={`incomeSources.${index}.incomeAmount`}
                  >
                    Paycheck amount
                  </FieldLabel>

                  <Input
                    id={`incomeSources.${index}.incomeAmount`}
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="2000"
                    {...form.register(
                      `incomeSources.${index}.incomeAmount`,
                      {
                        valueAsNumber: true,
                      }
                    )}
                  />

                  {amountError && (
                    <p className="text-sm text-destructive">
                      {amountError.message}
                    </p>
                  )}
                </Field>

                <Field>
                  <FieldLabel>Pay frequency</FieldLabel>

                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full justify-start"
                        />
                      }
                    >
                      {frequencyLabels[selectedFrequency]}
                    </DropdownMenuTrigger>

                    <DropdownMenuContent className="w-56">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>
                          Frequency
                        </DropdownMenuLabel>

                        <DropdownMenuRadioGroup
                          value={selectedFrequency}
                          onValueChange={(value) => {
                            form.setValue(
                              `incomeSources.${index}.payFrequency`,
                              value as PayFrequency,
                              {
                                shouldValidate: true,
                                shouldTouch: true,
                                shouldDirty: true,
                              }
                            );
                          }}
                        >
                          <DropdownMenuRadioItem value="weekly">
                            Weekly
                          </DropdownMenuRadioItem>

                          <DropdownMenuRadioItem value="biweekly">
                            Biweekly
                          </DropdownMenuRadioItem>

                          <DropdownMenuRadioItem value="semimonthly">
                            Semimonthly
                          </DropdownMenuRadioItem>

                          <DropdownMenuRadioItem value="monthly">
                            Monthly
                          </DropdownMenuRadioItem>
                        </DropdownMenuRadioGroup>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  {frequencyError && (
                    <p className="text-sm text-destructive">
                      {frequencyError.message}
                    </p>
                  )}
                </Field>
              </FieldGroup>
            </section>
          );
        })}
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={() => append({ ...emptyIncomeSource })}
      >
        Add another income source
      </Button>

      {form.formState.errors.incomeSources?.root && (
        <p className="text-sm text-destructive">
          {form.formState.errors.incomeSources.root.message}
        </p>
      )}

      <Button type="submit">
        Continue
      </Button>
    </form>
  );
}