import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  type Submission = {
    name : Text;
    email : Text;
    serviceType : Text;
    message : Text;
    timestamp : Int;
  };

  let submissions = List.empty<Submission>();

  var coachingPriceINR = 199;
  var thumbnailPriceINR = 99;

  public shared ({ caller }) func submitForm(name : Text, email : Text, serviceType : Text, message : Text) : async () {
    let submission : Submission = {
      name;
      email;
      serviceType;
      message;
      timestamp = 0;
    };

    submissions.add(submission);
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    submissions.toArray();
  };

  public query ({ caller }) func getPrices() : async (Nat, Nat) {
    (coachingPriceINR, thumbnailPriceINR);
  };

  public shared ({ caller }) func updatePrices(newCoachingPrice : Nat, newThumbnailPrice : Nat) : async () {
    if (newCoachingPrice == 0 or newThumbnailPrice == 0) {
      Runtime.trap("Prices must be greater than 0");
    };
    coachingPriceINR := newCoachingPrice;
    thumbnailPriceINR := newThumbnailPrice;
  };
};
