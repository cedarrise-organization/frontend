"use client";

import { Steps } from "@ark-ui/react/steps";
import { useRouter } from "@bprogress/next";
import { tw } from "@zayne-labs/toolkit-core";
import type { UseFormStateReturn } from "react-hook-form";
import { ClientGate } from "@/components/common/client-gate";
import { For } from "@/components/common/for";
import { IconBox } from "@/components/common/IconBox";
import type { MainAppRoutes } from "@/components/common/NavLink";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { cnJoin } from "@/lib/utils/cn";
import type { StepItemsArray } from "./utils";

type StepItemProps = {
	items: StepItemsArray;
};

function FormStepListImpl(props: StepItemProps) {
	const { items } = props;

	return (
		<Steps.List
			className="sticky top-0 z-10 flex justify-center rounded-[12px] bg-cedar-white/80 px-[60px] py-4
				backdrop-blur-sm lg:rounded-[20px]"
		>
			<For
				each={items}
				renderItem={(stepItem, index) => (
					<Steps.Item
						key={stepItem.title}
						index={index}
						className={cnJoin("flex items-center", index !== 0 && "w-full")}
					>
						{index !== 0 && (
							<Steps.Separator className="h-0.5 w-full bg-cedar-red/40 data-current:bg-cedar-red" />
						)}

						<Steps.Trigger
							className="grid size-4 place-content-center rounded-full outline-none lg:size-6"
						>
							<Steps.Indicator
								className="size-4 rounded-full border-2 border-cedar-red bg-cedar-white
									data-complete:bg-cedar-red/40 data-current:bg-cedar-red lg:size-6"
							/>
						</Steps.Trigger>
					</Steps.Item>
				)}
			/>
		</Steps.List>
	);
}

export function FormStepList(props: StepItemProps) {
	return (
		<ClientGate fallback={<FormStepListSkeleton count={props.items.length} />}>
			<FormStepListImpl {...props} />
		</ClientGate>
	);
}

function FormStepMainContentImpl(props: StepItemProps) {
	const { items } = props;

	return (
		<For
			each={items}
			renderItem={(stepItem, index) => (
				<Steps.Content
					key={stepItem.title}
					index={index}
					className="flex flex-col gap-10"
					suppressHydrationWarning={true}
				>
					<stepItem.StepComponent />
				</Steps.Content>
			)}
		/>
	);
}

export function FormStepMainContent(props: StepItemProps) {
	return (
		<ClientGate fallback={<FormStepMainContentSkeleton />}>
			<FormStepMainContentImpl {...props} />
		</ClientGate>
	);
}

const onScrollToTop = () => {
	window.scrollTo({ top: 0 });
};

type FormStepFooterProps = {
	onError?: (ctx: Pick<UseFormStateReturn<Record<string, unknown>>, "errors">) => void;
	onGoToNextStep?: () => void;
	onGoToPrevStep?: () => void;
};

function FormStepFooterImpl(props?: FormStepFooterProps) {
	const { onError, onGoToNextStep, onGoToPrevStep } = props ?? {};

	const btnClassName = tw`text-[12px]`;

	return (
		<Steps.Context>
			{(context) => (
				<div className="flex justify-end gap-3">
					{context.hasPrevStep && (
						<Steps.PrevTrigger asChild={true}>
							<Button
								className={btnClassName}
								onClick={() => {
									onGoToPrevStep?.();
									onScrollToTop();
								}}
							>
								Back
							</Button>
						</Steps.PrevTrigger>
					)}

					{context.hasNextStep && (
						<Form.Submit asChild={true}>
							{({ errors, isValid }) => (
								<Button
									className={btnClassName}
									onClick={() => {
										if (!isValid) {
											onError?.({ errors });
											return;
										}

										context.goToNextStep();
										onGoToNextStep?.();
										onScrollToTop();
									}}
								>
									Next
								</Button>
							)}
						</Form.Submit>
					)}

					{context.isCompleted && (
						<Form.Submit asChild={true}>
							{(formState) => (
								<Button
									className={btnClassName}
									isLoading={formState.isSubmitting}
									isDisabled={formState.isSubmitting}
								>
									Submit
								</Button>
							)}
						</Form.Submit>
					)}
				</div>
			)}
		</Steps.Context>
	);
}

export function FormStepFooter(props?: FormStepFooterProps) {
	return (
		<ClientGate fallback={<FormStepFooterSkeleton />}>
			<FormStepFooterImpl {...props} />
		</ClientGate>
	);
}

export function FormStepComponentSectionHeader(props: { note?: string; title: string }) {
	const { note = "*Please fill information correctly according to field tag", title } = props;

	return (
		<header className="flex items-center justify-between gap-6">
			<h2 className="shrink-0 text-[20px] leading-[1.2] lg:text-[24px]">{title}</h2>
			<p className="text-[11px]/3 text-cedar-black/64 max-lg:max-w-[132px] lg:text-[12px]/4">{note}</p>
		</header>
	);
}

export function FormPageHeader(props: {
	href: MainAppRoutes;
	replace?: boolean;
	title: string;
	withHistory?: boolean;
}) {
	const { href, replace, title, withHistory } = props;

	return (
		<header
			className="relative mt-6 flex h-[60px] w-full items-center gap-5 rounded-[12px] bg-cedar-black p-3
				text-cedar-white lg:mt-10 lg:h-[115px] lg:rounded-[20px] lg:p-5"
		>
			<FormPageBackButton href={href} replace={replace} withHistory={withHistory} />

			<h1 className="w-full text-center text-[20px]/[1.2] lg:text-[32px]">{title}</h1>
		</header>
	);
}

function FormPageBackButton(props: {
	href: MainAppRoutes;
	replace: boolean | undefined;
	withHistory?: boolean;
}) {
	const { href, replace, withHistory = true } = props;
	const router = useRouter();

	return (
		<Button
			theme="secondary"
			size="icon"
			className="shrink-0"
			onClick={() => {
				if (withHistory && window.history.length > 1) {
					router.back();
					return;
				}

				if (replace) {
					router.replace(href);
					return;
				}

				router.push(href);
			}}
		>
			<IconBox icon="ph:arrow-left" />
		</Button>
	);
}

// == Skeletons mirror the client-only parts above, so the layout doesn't shift once they mount

function FormStepListSkeleton(props: { count: number }) {
	const { count } = props;

	return (
		<div className="sticky top-0 z-10 flex justify-center px-[60px] py-4">
			<For
				each={count}
				renderItem={(index) => (
					<div key={index} className={cnJoin("flex items-center", index !== 0 && "w-full")}>
						{index !== 0 && <div className="h-0.5 w-full bg-cedar-red/40" />}

						<Skeleton className="size-4 shrink-0 rounded-full lg:size-6" />
					</div>
				)}
			/>
		</div>
	);
}

function FormStepMainContentSkeleton() {
	return (
		<div className="flex flex-col gap-10">
			<section className="flex flex-col gap-4 lg:gap-5">
				<div className="flex items-center justify-between gap-6">
					<Skeleton className="h-6 w-[180px] lg:h-[29px] lg:w-[240px]" />
					<Skeleton className="h-6 w-[132px] lg:h-8 lg:w-[200px]" />
				</div>

				<For
					each={4}
					renderItem={(index) => (
						<div key={index} className="flex flex-col gap-2">
							<Skeleton className="h-4 w-[120px]" />
							<Skeleton className="h-[54px] w-full rounded-[12px] lg:h-[64px]" />
						</div>
					)}
				/>
			</section>
		</div>
	);
}

function FormStepFooterSkeleton() {
	return (
		<div className="flex justify-end gap-3">
			<Skeleton className="h-12 w-[110px] rounded-[12px] lg:h-[70px] lg:w-[170px] lg:rounded-[20px]" />
		</div>
	);
}
