"use client";

import {
  PromptInput,
  PromptInputActionAddAttachments,
  PromptInputActionMenu,
  PromptInputActionMenuContent,
  PromptInputActionMenuTrigger,
  PromptInputAttachment,
  PromptInputAttachments,
  PromptInputBody,
  PromptInputButton,
  type PromptInputMessage,
  PromptInputModelSelect,
  PromptInputModelSelectContent,
  PromptInputModelSelectItem,
  PromptInputModelSelectTrigger,
  PromptInputModelSelectValue,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  PromptInputTools,
} from "@/components/ai-elements/prompt-input";
import { AudioLinesIcon,CheckIcon,XIcon, GlobeIcon, MicIcon } from "lucide-react";
import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent } from "@/components/ai-elements/message";
import { Response } from "@/components/ai-elements/response";
import { Button } from "@/components/ui/button";

import Animatedinput from "@/components/AnimatedInput";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import Image from "next/image";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const models = [
  { id: "gpt-4o", name: "GPT-4o" },
  { id: "claude-opus-4-20250514", name: "Claude 4 Opus" },
];

const InputDemo = () => {
  const [text, setText] = useState<string>("");
  const [model, setModel] = useState<string>(models[0].id);
  const [useMicrophone, setUseMicrophone] = useState<boolean>(false);
  const [useWebSearch, setUseWebSearch] = useState<boolean>(false);

  const { messages, status, sendMessage } = useChat();

  const handleSubmit = (message: PromptInputMessage) => {
    const hasText = Boolean(message.text);
    const hasAttachments = Boolean(message.files?.length);

    if (!(hasText || hasAttachments)) {
      return;
    }

    sendMessage(
      {
        text: message.text || "Sent with attachments",
        files: message.files,
      },
      {
        body: {
          model: model,
          webSearch: useWebSearch,
        },
      }
    );
    setText("");
  };

  return (
    <div className="max-w-4xl mx-auto justify-between p-6 flex  relative size-full rounded-lg border h-screen">
      <div className="flex  justify-between w-full  flex-col h-full ">
        <Conversation className=" ">
          <ConversationContent>
            {messages.map((message) => (
              <Message from={message.role} key={message.id}>
                <MessageContent>
                  {message.parts.map((part, i) => {
                    switch (part.type) {
                      case "text":
                        return (
                          <Response key={`${message.id}-${i}`}>
                            {part.text}
                          </Response>
                        );
                      default:
                        return null;
                    }
                  })}
                </MessageContent>
              </Message>
            ))}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>
        <div className="flex w-full items-center justify-between min-px-40">
          <PromptInput
            onSubmit={handleSubmit}
            className="mt-4 w-full justify-between "
            globalDrop
            multiple
          >
            <PromptInputSubmit
              disabled={!text && !status}
              status={status}
              className="m-2 rounded-xl"
            />

            <PromptInputTextarea
              onChange={(e) => setText(e.target.value)}
              value={text}
            />

            <AlertDialog>
              <AlertDialogTrigger>
                <Tooltip>
                  <TooltipTrigger>
                    <Button
                      className={
                        "rounded-xl m-2"
                      }
                      size="icon"
                      type="submit"
                      variant="outline"
                    >
                      <AudioLinesIcon className="size-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="pb-1">ویس مود</p>
                  </TooltipContent>
                </Tooltip>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader className="items-center">
                  <AlertDialogTitle>لطفا صحبت کنید</AlertDialogTitle>
                  <AlertDialogDescription>
            
        <Image src="/voice.gif" width={150} height={150} alt="voice mode" />
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter >
                  <AlertDialogCancel>
                    <XIcon className=""/>
                  </AlertDialogCancel>
                  <AlertDialogAction>
                    <CheckIcon/>
                    </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </PromptInput>
        </div>

        {/* <Animatedinput></Animatedinput> */}
      </div>
    </div>
  );
};

export default InputDemo;
