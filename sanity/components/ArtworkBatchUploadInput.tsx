import { type ChangeEvent, useState } from "react";
import { set, useClient, type ArrayOfObjectsInputProps } from "sanity";
import { randomKey } from "@sanity/util/content";
import { apiVersion } from "../env";

export function ArtworkBatchUploadInput(props: ArrayOfObjectsInputProps) {
  const { onChange, value = [] } = props;
  const client = useClient({ apiVersion });
  const [isUploading, setIsUploading] = useState(false);

  const handleBatchUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;

    if (!files?.length) {
      return;
    }

    setIsUploading(true);

    try {
      const uploads = await Promise.all(
        Array.from(files).map(async (file) => {
          const asset = await client.assets.upload("image", file, {
            filename: file.name,
          });

          return {
            _key: randomKey(12),
            _type: "artistArtwork",
            image: {
              _type: "image",
              asset: { _type: "reference", _ref: asset._id },
            },
          };
        }),
      );

      onChange(set([...value, ...uploads]));
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      <div
        style={{
          border: "1px solid var(--card-border-color, #ded2c0)",
          borderRadius: "4px",
          padding: "1rem",
          background: "var(--card-bg-color, #fffaf2)",
        }}
      >
        <p style={{ margin: 0, fontWeight: 600 }}>Batch upload</p>
        <p style={{ margin: "0.5rem 0 1rem", opacity: 0.75 }}>
          Select multiple images at once. Title, medium, and year are optional.
        </p>
        <label htmlFor="artwork-batch-upload">
          <input
            accept="image/*"
            disabled={isUploading}
            id="artwork-batch-upload"
            multiple
            onChange={handleBatchUpload}
            type="file"
          />
          {isUploading ? " Uploading..." : null}
        </label>
      </div>
      {props.renderDefault(props)}
    </div>
  );
}
