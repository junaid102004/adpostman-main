import React, { useState } from "react";
import { BiReply } from "@/icons/MaterialSymbolsCalendarToday";
import { useAppSelector } from "@/lib/hooks";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { toast } from "react-toastify";
import AxiosHelper from "@/helper/AxiosHelper";
import { useRouter } from "next/navigation";
// import { HugeiconsMessageMultiple01 } from '@icons-pack/hugeicons';
import * as Yup from "yup";

export interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
  avatar: string;
  replies?: Comment[];
}

const CommentComponent: React.FC<{ comment: any; level?: number }> = ({
  comment,
  level = 0,
}) => {
  const router = useRouter();
  const { isLogin, user } = useAppSelector((store) => store?.user);
  const [isReplying, setIsReplying] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const [replies, setReplies] = useState(comment.children || []);
  const [commentloading, setCommentLoading] = useState(false);

  //   const handleReply = () => {
  //     if (!replyContent.trim()) return;

  //     const newReply: Comment = {
  //       id: Math.random().toString(),
  //       author: "Current User",
  //       content: replyContent,
  //       date: new Date().toLocaleDateString("en-US", {
  //         year: "numeric",
  //         month: "long",
  //         day: "numeric",
  //       }),
  //       avatar: "/images/writer.png",
  //     };

  //     setReplies([...replies, newReply]);
  //     setReplyContent("");
  //     setIsReplying(false);
  //   };

  console.log("replies", replies)

  return (
    <div className="w-full">
      <div className="relative grid grid-cols-5 gap-5 mt-5 border-b-2 border-gray-300 pb-5">
        <div className="col-span-5 cmd:col-span-4 mt-12 ">
          <div className="flex flex-row gap-3 items-center mb-2">
            <div className="w-[60px] h-[60px] bg-[#F2F4F8] rounded-full overflow-hidden flex items-center justify-center">
              <img className="w-full h-full rounded-full" src={comment?.userData?.profile} alt="" />
            </div>
            <div>
              <h3 className="font-bold text-[#3A4E5F] text-[16px]">
                {comment.name}
              </h3>
              <p className="text-[#777676] text-[10px] mb-3">
                {new Date(comment.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
          <p className="text-[#6F6D6D] text-sm sm:text-[16px]">
            {comment.comment}
          </p>
        </div>
        <div className="top-2 right-4 absolute cmd:relative cmd:col-span-1 flex justify-center">
          <div
            className="w-[40px] h-[40px] bg-[#F2F4F8] rounded-full flex items-center justify-center cursor-pointer"
            onClick={() => setIsReplying(!isReplying)}
          >
            <BiReply />
          </div>
        </div>
      </div>

      {isReplying && (
        <Formik
          enableReinitialize
          initialValues={{
            name: user?.name,
            email: user?.email,
            blogId: comment?.blogId,
            comment: "",
            parentCommentId: comment?._id,
          }}
          validationSchema={Yup.object({
            comment: Yup.string().required("Comment is required"),
          })}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            setCommentLoading(true);
            try {
              if (!isLogin) {
                toast.error("First Login");
                setCommentLoading(false);
                return router.push("login");
              }
        
              const response = await AxiosHelper.postData(
                "commentBlog",
                values
              );
              if (response?.status) {
                resetForm();
                setReplies((prevReplies:any) => [response.data.data, ...prevReplies])
              }
            } catch (error) {
              console.error("Error submitting comment", error);
            } finally {
              setCommentLoading(false);
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="mt-4 ml-16">
              <Field
                as="textarea"
                name="comment"
                // onChange={(e: any) => setReplyContent(e.target.value)}
                placeholder="Write your reply..."
                className="w-full min-h-[100px] mb-2 p-2 border rounded outline-none"
              />
              <ErrorMessage
                name="comment"
                component="div"
                className="text-red-500"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={isSubmitting || commentloading}
                  //   onClick={handleReply}
                  className="bg-[#F2F4F8] text-[#3A4E5F] hover:bg-[#e5e7eb] px-4 py-2 rounded"
                >
                  {commentloading ? "Submitting..." : "Submit Reply"}
                </button>
                <button
                  onClick={() => setIsReplying(false)}
                  className="border border-[#3A4E5F] text-[#3A4E5F] px-4 py-2 rounded"
                >
                  Cancel
                </button>
              </div>
            </Form>
          )}
        </Formik>
      )}
      {replies.length > 0 && (
        <div className={`ml-16 mt-4`}>
          {replies.map((reply: any) => (
            <CommentComponent
              key={reply.id}
              comment={reply}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface CommentSectionProps {
  initialComments: Comment[];
}

const CommentSection: React.FC<CommentSectionProps> = ({ initialComments }) => {
  return (
    <div className="col-span-5 mb-12">
      {initialComments?.map((comment: any) => (
        <CommentComponent key={comment?._id} comment={comment} />
      ))}
    </div>
  );
};

export default CommentSection;
