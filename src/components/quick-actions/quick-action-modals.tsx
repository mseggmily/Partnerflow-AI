"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { FieldGroup, Label, Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { campaigns, creators, type CreatorPlatform } from "@/lib/mock-data";
import {
  outreachPipelineStages,
  type OutreachPipelineStage,
  type PriorityLevel,
} from "@/lib/pipeline-data";
import type { QuickActionId } from "@/lib/quick-actions";
import { formatCurrency } from "@/lib/utils";

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <FieldGroup>
      <Label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </Label>
      {children}
    </FieldGroup>
  );
}

function SuccessMessage({
  title,
  detail,
  onClose,
}: {
  title: string;
  detail: string;
  onClose: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-md border border-primary/25 bg-primary/10 p-4">
        <p className="font-medium text-foreground">{title}</p>
        <p className="mt-1 text-[13px] text-muted-foreground">{detail}</p>
      </div>
      <Button className="w-full" onClick={onClose}>
        Done
      </Button>
    </div>
  );
}

function AddCreatorModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [platform, setPlatform] = useState<CreatorPlatform>("Instagram");
  const [niche, setNiche] = useState("");
  const [location, setLocation] = useState("");
  const [rate, setRate] = useState("");

  const reset = () => {
    setSaved(false);
    setName("");
    setHandle("");
    setPlatform("Instagram");
    setNiche("");
    setLocation("");
    setRate("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Add a new creator"
      description="Add a creator to your roster. They'll appear in the Creators index immediately."
    >
      {saved ? (
        <SuccessMessage
          title={`${name} added to your roster`}
          detail={`@${handle.replace(/^@/, "")} on ${platform} is now in your creator database as a prospect.`}
          onClose={handleClose}
        />
      ) : (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
          }}
        >
          <FormField label="Full name">
            <Input
              required
              placeholder="Maya Chen"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </FormField>
          <FormField label="Handle">
            <Input
              required
              placeholder="@mayachen"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
            />
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Platform">
              <Select
                value={platform}
                onChange={(e) =>
                  setPlatform(e.target.value as CreatorPlatform)
                }
              >
                <option value="Instagram">Instagram</option>
                <option value="TikTok">TikTok</option>
                <option value="YouTube">YouTube</option>
                <option value="X">X</option>
                <option value="LinkedIn">LinkedIn</option>
              </Select>
            </FormField>
            <FormField label="Rate (USD)">
              <Input
                type="number"
                min={0}
                placeholder="5000"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
            </FormField>
          </div>
          <FormField label="Niche">
            <Input
              placeholder="Beauty, Fintech, Fitness..."
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
            />
          </FormField>
          <FormField label="Location">
            <Input
              placeholder="Los Angeles, CA"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </FormField>
          <div className="flex gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Add creator
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}

function LogDealModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [saved, setSaved] = useState(false);
  const [creatorName, setCreatorName] = useState("");
  const [campaignId, setCampaignId] = useState(campaigns[0]?.id ?? "");
  const [stage, setStage] = useState<OutreachPipelineStage>("sourced");
  const [rate, setRate] = useState("");
  const [priority, setPriority] = useState<PriorityLevel>("medium");

  const campaign = campaigns.find((c) => c.id === campaignId);

  const reset = () => {
    setSaved(false);
    setCreatorName("");
    setCampaignId(campaigns[0]?.id ?? "");
    setStage("sourced");
    setRate("");
    setPriority("medium");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Log a pipeline deal"
      description="Add a new deal to your outreach pipeline and assign it to a campaign."
    >
      {saved ? (
        <SuccessMessage
          title="Deal logged to pipeline"
          detail={`${creatorName} was added to ${campaign?.name ?? "your campaign"} at the ${stage} stage.`}
          onClose={handleClose}
        />
      ) : (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
          }}
        >
          <FormField label="Creator name">
            <Input
              required
              placeholder="Jordan Lee"
              value={creatorName}
              onChange={(e) => setCreatorName(e.target.value)}
            />
          </FormField>
          <FormField label="Campaign">
            <Select
              value={campaignId}
              onChange={(e) => setCampaignId(e.target.value)}
            >
              {campaigns.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Stage">
              <Select
                value={stage}
                onChange={(e) =>
                  setStage(e.target.value as OutreachPipelineStage)
                }
              >
                {outreachPipelineStages.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField label="Priority">
              <Select
                value={priority}
                onChange={(e) =>
                  setPriority(e.target.value as PriorityLevel)
                }
              >
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </Select>
            </FormField>
          </div>
          <FormField label="Estimated deal value (USD)">
            <Input
              type="number"
              min={0}
              placeholder="6500"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </FormField>
          <div className="flex gap-2 pt-1">
            <Button type="button" variant="outline" className="flex-1" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Log deal
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}

function CampaignBriefModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [goal, setGoal] = useState("");
  const [budget, setBudget] = useState("");
  const [brief, setBrief] = useState("");

  const reset = () => {
    setSaved(false);
    setName("");
    setBrand("");
    setGoal("");
    setBudget("");
    setBrief("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Launch a campaign brief"
      description="Create a new campaign with goals, budget, and deliverable outline."
    >
      {saved ? (
        <SuccessMessage
          title={`Campaign "${name}" created`}
          detail={`Brief saved for ${brand}. Assign creators and track deliverables from the Campaigns index.`}
          onClose={handleClose}
        />
      ) : (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
          }}
        >
          <FormField label="Campaign name">
            <Input
              required
              placeholder="Summer Skincare Launch"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </FormField>
          <FormField label="Brand">
            <Input
              required
              placeholder="Lumina Beauty"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            />
          </FormField>
          <FormField label="Campaign goal">
            <Input
              placeholder="Brand awareness + product launch"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
          </FormField>
          <FormField label="Budget (USD)">
            <Input
              type="number"
              min={0}
              placeholder="85000"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
          </FormField>
          <FormField label="Brief outline">
            <Textarea
              rows={4}
              placeholder="Deliverables, timeline, brand guidelines..."
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
            />
          </FormField>
          <div className="flex gap-2 pt-1">
            <Button type="button" variant="outline" className="flex-1" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Launch campaign
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}

function DraftOutreachModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [saved, setSaved] = useState(false);
  const [creatorId, setCreatorId] = useState(creators[0]?.id ?? "");
  const [campaignId, setCampaignId] = useState(campaigns[0]?.id ?? "");
  const [tone, setTone] = useState("professional");
  const [notes, setNotes] = useState("");

  const creator = creators.find((c) => c.id === creatorId);
  const campaign = campaigns.find((c) => c.id === campaignId);

  const reset = () => {
    setSaved(false);
    setCreatorId(creators[0]?.id ?? "");
    setCampaignId(campaigns[0]?.id ?? "");
    setTone("professional");
    setNotes("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Draft AI outreach"
      description="Generate a personalized first-touch message for a creator."
    >
      {saved ? (
        <SuccessMessage
          title="Outreach draft ready"
          detail={`AI generated a ${tone} outreach message for ${creator?.name ?? "your creator"} about ${campaign?.name ?? "your campaign"}. Open AI Workspace to edit and send.`}
          onClose={handleClose}
        />
      ) : (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
          }}
        >
          <FormField label="Creator">
            <Select
              value={creatorId}
              onChange={(e) => setCreatorId(e.target.value)}
            >
              {creators.slice(0, 12).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.platform})
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label="Campaign">
            <Select
              value={campaignId}
              onChange={(e) => setCampaignId(e.target.value)}
            >
              {campaigns.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label="Tone">
            <Select value={tone} onChange={(e) => setTone(e.target.value)}>
              <option value="professional">Professional</option>
              <option value="friendly">Friendly & casual</option>
              <option value="direct">Direct & concise</option>
            </Select>
          </FormField>
          <FormField label="Context notes (optional)">
            <Textarea
              rows={3}
              placeholder="Mention their recent post, product fit, or campaign angle..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </FormField>
          <div className="flex gap-2 pt-1">
            <Button type="button" variant="outline" className="flex-1" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Generate draft
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}

function ReviewRoiModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const metrics = [
    { label: "Total spend (7d)", value: formatCurrency(62400) },
    { label: "Attributed revenue", value: formatCurrency(248600) },
    { label: "Avg. campaign ROI", value: "4.2x" },
    { label: "Deals closed", value: "6" },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Weekly ROI snapshot"
      description="Performance summary for the past 7 days across all active campaigns."
    >
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-md border border-border bg-secondary p-3"
            >
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {m.label}
              </p>
              <p className="mt-1 font-serif text-lg text-foreground">{m.value}</p>
            </div>
          ))}
        </div>
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          Summer Glow Launch and FitFlow Q2 Push are exceeding ROI targets.
          CloudStack Enterprise needs creator reallocation — see full analytics
          for niche breakdowns.
        </p>
        <Button className="w-full" onClick={onClose}>
          Close snapshot
        </Button>
      </div>
    </Modal>
  );
}

export function QuickActionModals({
  action,
  onClose,
}: {
  action: QuickActionId | null;
  onClose: () => void;
}) {
  return (
    <>
      <AddCreatorModal open={action === "add-creator"} onClose={onClose} />
      <LogDealModal open={action === "log-deal"} onClose={onClose} />
      <CampaignBriefModal open={action === "campaign-brief"} onClose={onClose} />
      <DraftOutreachModal open={action === "draft-outreach"} onClose={onClose} />
      <ReviewRoiModal open={action === "review-roi"} onClose={onClose} />
    </>
  );
}
