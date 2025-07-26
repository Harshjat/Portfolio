"use client";

import React, { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { personalizeBackground } from '@/ai/flows/personalize-background';
import type { PersonalizeBackgroundOutput } from '@/ai/flows/personalize-background';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Slider } from '@/components/ui/slider';
import { Bot, Sparkles } from 'lucide-react';

const formSchema = z.object({
  starDensity: z.number().min(0).max(1),
  meteorFrequency: z.number().min(0).max(1),
  cosmicParticleIntensity: z.number().min(0).max(1),
});

type FormValues = z.infer<typeof formSchema>;
type BackgroundState = Omit<PersonalizeBackgroundOutput, 'explanation'>;

interface BackgroundCustomizerProps {
  onPersonalize: (newValues: BackgroundState) => void;
  initialValues: BackgroundState;
}

export default function BackgroundCustomizer({ onPersonalize, initialValues }: BackgroundCustomizerProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [userActions, setUserActions] = useState<string[]>(['Viewed space-themed projects']);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      starDensity: initialValues.starDensity,
      meteorFrequency: initialValues.meteorFrequency,
      cosmicParticleIntensity: initialValues.cosmicParticleIntensity,
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    try {
      const result = await personalizeBackground({
        interactionData: {
          ...data,
          userActions: userActions,
        },
      });
      onPersonalize({
        starDensity: result.starDensity,
        meteorFrequency: result.meteorFrequency,
        cosmicParticleIntensity: result.cosmicParticleIntensity,
      });
      form.reset({
        starDensity: result.starDensity,
        meteorFrequency: result.meteorFrequency,
        cosmicParticleIntensity: result.cosmicParticleIntensity,
      });

      toast({
        title: '✨ Background Personalized!',
        description: (
          <div className="flex items-start gap-2">
            <Bot className="h-4 w-4 mt-1"/>
            <p>{result.explanation}</p>
          </div>
        )
      });
    } catch (error) {
      console.error('Personalization failed:', error);
      toast({
        variant: 'destructive',
        title: 'Oops! Something went wrong.',
        description: 'Could not personalize the background.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="secondary"
          size="icon"
          className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg"
          aria-label="Customize Background"
        >
          <Sparkles className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent className="bg-background/90 backdrop-blur-lg">
        <SheetHeader>
          <SheetTitle>Customize Your Cosmos</SheetTitle>
          <SheetDescription>
            Adjust the sliders to change the background, or let our AI personalize it for you based on your preferences.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 py-8">
            <FormField
              control={form.control}
              name="starDensity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Star Density</FormLabel>
                  <FormControl>
                    <Slider
                      defaultValue={[field.value]}
                      max={1}
                      step={0.1}
                      onValueChange={(value) => field.onChange(value[0])}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="meteorFrequency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Meteor Frequency</FormLabel>
                  <FormControl>
                    <Slider
                      defaultValue={[field.value]}
                      max={1}
                      step={0.1}
                      onValueChange={(value) => field.onChange(value[0])}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cosmicParticleIntensity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cosmic Particle Intensity</FormLabel>
                  <FormControl>
                    <Slider
                      defaultValue={[field.value]}
                      max={1}
                      step={0.1}
                      onValueChange={(value) => field.onChange(value[0])}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <SheetFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? 'Personalizing...' : 'AI Personalize'}
                <Bot className="ml-2 h-4 w-4" />
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
