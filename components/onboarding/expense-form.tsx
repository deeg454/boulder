'use client'

import { useState } from "react"
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import {
  SubmitHandler,
  useFieldArray,
  useForm,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";


{/*expenses have a type(monthly, yearly,weekly,even daily) */}

const expenseFrequencies = [
  "daily",
  "weekly",
  "biweekly",
  "semimonthly",
  "monthly",
] as const;

const expenseSchema = z.object({
    title: z.string().min(1,"Please provide a name for this expense"),
    expenseAmount: z.number().positive("expense must be greater than 0"),
    expenseFrequency: z.enum(expenseFrequencies),
});

const expenseFormSchema = z.object({
    expenses: z.array(expenseSchema)
});

type ExpenseFormValues = z.infer<typeof expenseFormSchema>;

type expenseFrequency = ExpenseFormValues["expenses"][number]["expenseFrequency"];

const frequencyLabels: Record<expenseFrequency, string> = {
  daily: "daily",
  weekly: "Weekly",
  biweekly: "Biweekly",
  semimonthly: "Semimonthly",
  monthly: "Monthly",
};


export default function ExpenseForm(){
    return();
}